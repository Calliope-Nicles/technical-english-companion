import { readFileSync } from 'node:fs';
import { isAgentLoopRequest } from '@deepseek-ai/dsh-llm';
import { outputInstructions, renderOutput } from './output.mjs';

export const name = 'technical-english-companion';
export const inject = ['systemPrompt'];
const koreanNamesChineseGlosses = '{{tt:韩语名称|中文释义}}';

function messageText(message) {
  return message.content.filter(block => block.type === 'text').map(block => block.text).join('\n');
}

function singleLanguage(name) {
  return !/[语文]/u.test(name.slice(0, -1));
}

function explicitTurnTerms(text) {
  const clause = /^\s*(?:仅|只)?(?:这次|本次|本轮)(?:回答)?[，,]?\s*(?:请)?(?:把|将)?(?:专业语言|(?:专业|技术)?术语)(?:名称)?(?:改用|改为|换成|使用|用)(\p{Script=Han}{1,8}[语文])\s*(?:[。！!\n]|$)/u.exec(text);
  if (!clause || !singleLanguage(clause[1])) return;
  // Leave a later language correction to the ordinary language instructions.
  // 同一消息后面还有改选语言的要求时，交由原有语言规则判断。
  if (/(?:改用|改为|换成|(?:专业语言|术语)(?:名称)?(?:使用|用))\p{Script=Han}{1,8}[语文]/u.test(text.slice(clause[0].length))) return;
  return clause[1];
}

function referenceTemplate(messages, currentText, turnTerms, turn) {
  // Read declarations from the admitted user history, including after a session reopens.
  // 从宿主当前对话中的真人消息读取声明，重新打开对话时也沿用这段历史。
  const declaration = messages.findLast(message => {
    if (message.source?.kind !== 'user') return false;
    const text = messageText(message);
    return /^\s*(?:本对话(?:中)?(?:请)?用|Durante esta conversación\s*,|이 대화에서는\s)/iu.test(text)
      || /^\s*For this conversation\s*,\s*(?:answer in\b|use [\p{L} -]+ for technical terms\b)/iu.test(text);
  });
  if (!declaration) return;
  const text = messageText(declaration);
  const chinese = /^\s*本对话(?:中)?(?:请)?用(\p{Script=Han}{1,8}[语文])回答[，,]\s*(?:专业语言|(?:专业|技术)?术语)(?:名称)?用(\p{Script=Han}{1,8}[语文])\s*(?:[。！!\n]|$)/u.exec(text);
  const korean = /^\s*이 대화에서는\s+([가-힣]+)로\s+답하고\s+전문 용어는\s+([가-힣]+)로\s+써 주세요\s*(?:[.!\n]|$)/u.exec(text);
  const english = /^\s*For this conversation\s*,\s*answer in (\p{L}+) and use (\p{L}+) for technical terms\s*(?:[.!\n]|$)/iu.exec(text);
  const pair = chinese ?? korean ?? english ?? /^\s*Durante esta conversación\s*,\s*responde en (\p{L}+) y usa (?:el )?(\p{L}+) para los términos técnicos\s*(?:[.!\n]|$)/iu.exec(text);
  if (!pair || (chinese && (!singleLanguage(pair[1]) || !singleLanguage(pair[2])))) return;
  const turnResponse = /^\s*(?:仅|只)?(?:这次|本次|本轮)[，,]?\s*(?:请)?用(\p{Script=Han}{1,8}[语文])(?:解释|回答)/u.exec(currentText);
  const response = turnResponse && singleLanguage(turnResponse[1]) ? turnResponse[1] : pair[1];
  const terms = turnTerms ?? pair[2];
  const fields = chinese ? `${terms}名称|${response}释义`
    : korean ? `${terms} 이름|${response} 풀이`
    : english ? `${terms} name|${response} definition` : `nombre en ${terms}|definición en ${response}`;
  const marker = `{{tt:${fields}}}`;
  let naming = marker === koreanNamesChineseGlosses
    ? 'Use the Korean name at every mention in the surrounding prose. Inside a definition, describe other concepts in Chinese. Reuse an earlier Chinese definition when its meaning still fits.'
    : `Use its idiomatic ${terms} name at every mention.`;
  if (turnTerms && turnTerms !== pair[2]) {
    naming = `For this one reply, rebuild every selected name in ${terms} before writing the first sentence. For each earlier reference keep only a suitable definition in ${response}, and translate its name from ${pair[2]} into ${terms}. ` + naming;
    if (pair[2] === '日语' && marker === koreanNamesChineseGlosses) {
      naming += ' For example, use {{tt:함수|可调用的代码单元}} and {{tt:반환값|交回给调用方的结果}} when those two concepts recur.';
    }
  }
  if (korean) {
    naming += ' At every later mention of that concept in this answer, use {{tt:NAME}} with the same name. Leave the explanatory parentheses to the renderer, including when continuing a previous answer.';
  }
  if (english) {
    naming += ` If a previous answer defined the concept in another language, translate that definition into ${response} inside this reply's first reference.`;
  }
  // DSH omits identical snapshots. The turn number refreshes the reminder after each new question.
  // DSH 会合并相同的上下文。轮次号使新的提问后也有本轮的首次释义提醒。
  return `For reply ${turn}, honor the user's latest language choices and annotation exceptions. When ${response} prose and ${terms} names apply, mark each selected concept separately as ${marker}. ${naming} At its first mention in this reply, include a brief definition entirely in ${response} even if the previous answer already explained it.`;
}

function chineseFunctionSpelling(messages) {
  const userIndex = messages.findLastIndex(message => message.role === 'user' && message.source?.kind === 'user');
  if (userIndex < 0) return;
  // Use the host's fields for this question and the user's own unambiguous Chinese spelling.
  // 采用本轮宿主提供的语言字段，并沿用提问中唯一明确的中文写法。
  const snapshot = messages.slice(userIndex + 1).findLast(message => message.source?.kind === 'runtime-context');
  const fields = snapshot?.source.sections?.find(section => section.name === `${name}:language-fields`);
  if (!fields?.text.includes(koreanNamesChineseGlosses)) return;
  const spellings = new Set(messageText(messages[userIndex]).match(/函[数數]/gu));
  if (spellings.size === 1) return [...spellings][0];
}

export function apply(ctx) {
  const text = readFileSync(new URL('../terminology.md', import.meta.url), 'utf8');

  // Cordis removes this registration when the plugin unloads.
  // Cordis 会在插件卸载时移除此注册。
  ctx.systemPrompt.section({
    name: `${name}:rules`,
    order: 100,
    text,
    interpolate: false,
  });
  ctx.systemPrompt.section({
    name: `${name}:output`,
    order: 101,
    text: outputInstructions,
    interpolate: false,
  });
  // DSH reuses a signal across steps of one turn and refreshes context after pre-step.
  // DSH 在同一轮的各步骤中复用信号，并在 pre-step 之后刷新模型上下文。
  const turnTerms = new WeakMap();
  const templates = new WeakMap();
  ctx.systemPrompt.context({
    name: `${name}:turn-terms`,
    order: 101,
    interpolate: false,
    text: ({ signal }) => {
      const language = turnTerms.get(signal);
      return language ? `For this reply, the user's opening instruction sets TERMS = ${language} for every selected name. Keep prose and glosses in the active RESPONSE. Follow any later user correction.` : '';
    },
  });
  ctx.systemPrompt.context({
    name: `${name}:language-fields`,
    order: 102,
    interpolate: false,
    text: ({ signal }) => templates.get(signal) ?? '',
  });
  ctx.on('agent/pre-step', async ({ agent, signal, turn }, next) => {
    const decision = await next();
    if (decision.kind === 'enter') {
      const user = decision.messages.findLast(message => message.source.kind === 'user');
      if (user) {
        const text = messageText(user);
        const language = explicitTurnTerms(text);
        if (language) turnTerms.set(signal, language);
        else turnTerms.delete(signal);
        const messages = [...agent.session.deriveMessages(), ...decision.messages];
        templates.set(signal, referenceTemplate(messages, text, language, turn));
      }
    }
    return decision;
  }, { global: true });
  // Agent LLM services live in isolated contexts; this profile-level listener owns no LLM service.
  // 智能体模型服务位于隔离上下文；此配置档案级监听器不依赖根层模型服务。
  ctx.on('llm/stream', (request, next) => {
    if (!isAgentLoopRequest(request)) return next();
    return renderOutput(next(), request, chineseFunctionSpelling(request.messages));
  }, { global: true });
}
