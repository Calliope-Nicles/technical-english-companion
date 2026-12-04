import { LlmError } from '@deepseek-ai/dsh-llm';

const envelopeVersion = 4;
const languageTag = /^[a-z]{2,8}(?:-[a-z0-9]{1,8})*$/i;

export const responseFormat = {
  type: 'json_schema',
  name: 'technical_terms',
  strict: true,
  schema: {
    type: 'object',
    properties: {
      language: { type: 'string' },
      targetLanguage: { type: 'string' },
      concepts: { type: 'array', items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          meaning: { type: 'string' },
        },
        required: ['id', 'name', 'meaning'], additionalProperties: false,
      } },
      content: { type: 'array', items: {
        type: 'object',
        properties: {
          kind: { type: 'string', enum: ['text', 'concept', 'literal', 'code'] },
          value: { type: 'string' },
        },
        required: ['kind', 'value'], additionalProperties: false,
      } },
    },
    required: ['language', 'targetLanguage', 'concepts', 'content'], additionalProperties: false,
  },
};

export const structuredInstructions = `Complete the user's task and return the technical_terms JSON object required by the response format. The user sees only the rendered content.
Resolve the response and target languages independently for the current turn, using the shared rules above. Set language to the response language tag and targetLanguage to the target language tag (for example en, zh, es, ja, ko or zh-Hant). The two values can change independently for one answer or for the conversation. A previous assistant reply or an expired style exception does not establish a preference.
For every answer, start a fresh concepts table. Each entry has one unique id, the exact technical name in the target language in name, and a brief meaning in the response language. Keep meanings self-contained and accurate for every use of the concept. Use distinct entries for different operations or senses. Use local words in meanings rather than introducing another technical name there. For zh, ja and ko, keep Latin letters out of meanings and put identifiers in separate literal segments.
An ordered content array contains text, concept, literal and code segments. A concept segment has the concept id in value. Use it for EVERY mention of each selected concept, including abbreviations, local synonyms, later sentences, compound phrases, lists and headings. The renderer inserts the first gloss and uses the same name on later mentions. Keep translated synonyms and extra glosses out of the surrounding text. If the user requires both concepts in each of two sentences, plan two segments for each concept, distributed one per sentence. Pronouns and the concepts table do not count as prose mentions.
Use text for surrounding prose and Markdown structure. In Korean, choose particles based on the pronunciation of the displayed name, including at its first mention, not on the gloss. For example, the English name String ends in 스트링 and takes 을; Return value ends in 밸류 and takes 를. Use literal for inline code, identifiers, commands, paths, URLs and verbatim quotations. Use code for complete fenced code blocks, with their unchanged fences. Preserve spaces and exact text within both kinds of segments. For an active style exception that omits annotations, use the requested prose and an empty concepts table.
Check explanations against what the supplied code does. A definition alone does not call a function or print its result. Returning text that resembles an error name does not raise that error. Distinguish declared parameters from values passed in a call.
For English narrative with Japanese terms, a possible answer is {"language":"en","targetLanguage":"ja","concepts":[{"id":"cache","name":"キャッシュ","meaning":"temporary storage for reused data"}],"content":[{"kind":"text","value":"A "},{"kind":"concept","value":"cache"},{"kind":"text","value":" speeds up repeated reads. Refresh the "},{"kind":"concept","value":"cache"},{"kind":"text","value":" when the original data changes."}]}.
Older assistant replies may use rendered prose or the previous JSON format with english instead of name. Always produce the current format. Before emitting it, silently review sentence and repetition counts, terminology and meanings, and unmarked mentions in text. Convert those mentions to concept segments in this generation while leaving ordinary words and literal content intact.`;

function invalid(reason) {
  return new LlmError(`Terminology output is invalid (${reason}). 专业语言输出无效（${reason}）。`, 'TERMINOLOGY_FORMAT');
}

function objectWith(value, keys) {
  if (!value || typeof value !== 'object' || Array.isArray(value)
    || Object.keys(value).length !== keys.length || keys.some(key => !Object.hasOwn(value, key))) throw invalid('object-fields');
}

const fencedCode = /^(`{3,}|~{3,})[^\r\n]*\r?\n((?:[\s\S]*\r?\n)?)\1[ \t]*(?:\r?\n)?$/;

export function renderStructured(text, version = envelopeVersion, codeBlocks = []) {
  let document;
  try {
    document = JSON.parse(text);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    throw invalid('json');
  }
  const legacy = version < envelopeVersion;
  objectWith(document, legacy ? ['language', 'concepts', 'content'] : ['language', 'targetLanguage', 'concepts', 'content']);
  const { language, targetLanguage } = document;
  if (legacy ? !['zh', 'es', 'ja', 'ko'].includes(language)
    : [language, targetLanguage].some(tag => typeof tag !== 'string' || !languageTag.test(tag))) throw invalid('language');
  if (!Array.isArray(document.concepts) || !Array.isArray(document.content) || !document.content.length) throw invalid('lists');
  const responseLanguage = language.toLowerCase().split('-')[0];
  const concepts = new Map();
  const meanings = new Map();
  const nameField = legacy ? 'english' : 'name';
  const namePattern = legacy ? /[A-Za-z]/ : /\p{L}/u;
  for (const concept of document.concepts) {
    objectWith(concept, ['id', nameField, 'meaning']);
    for (const value of Object.values(concept)) {
      if (typeof value !== 'string' || !value.trim() || value !== value.trim() || /[\r\n]/.test(value)) throw invalid('concept-fields');
    }
    const { id, meaning, [nameField]: name } = concept;
    if (version >= 3 && ['zh', 'ja', 'ko'].includes(responseLanguage) && /[A-Za-z]/.test(meaning)) throw invalid('gloss-language');
    if (!namePattern.test(name) || concepts.has(id) || meanings.has(name) && meanings.get(name) !== meaning) throw invalid('concept-table');
    concepts.set(id, { name, meaning });
    meanings.set(name, meaning);
  }
  for (const segment of document.content) {
    objectWith(segment, ['kind', 'value']);
    if (typeof segment.value !== 'string') throw invalid('segment-value');
  }
  // Keep exact English recovery in non-English prose. English prose may use the same word in an ordinary sense.
  // 在非英语正文中保留英文名精确匹配。英文正文中的同形词可能仅表示普通含义。
  const recoverEnglish = version >= 3 && (legacy || responseLanguage !== 'en' && /^en(?:-|$)/i.test(targetLanguage));
  const names = new Map([...concepts].map(([id, concept]) => [concept.name, id]));
  const pattern = recoverEnglish && names.size ? new RegExp('(?<![A-Za-z0-9_])(' + [...names.keys()]
    .sort((a, b) => b.length - a.length).map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-z0-9_])', 'g') : null;
  const content = !pattern ? document.content : document.content.flatMap(segment => {
    if (segment.kind !== 'text') return [segment];
    const parts = [];
    let offset = 0;
    for (const match of segment.value.matchAll(pattern)) {
      parts.push({ kind: 'text', value: segment.value.slice(offset, match.index) },
        { kind: 'concept', value: names.get(match[0]) });
      offset = match.index + match[0].length;
    }
    parts.push({ kind: 'text', value: segment.value.slice(offset) });
    return parts;
  });
  const introduced = new Set();
  let rendered = '', previousKind;
  for (const segment of content) {
    let value = segment.value;
    if (segment.kind === 'concept') {
      if (!concepts.has(value)) throw invalid('concept-reference');
      const { name, meaning } = concepts.get(value);
      value = introduced.has(name) ? name
        : responseLanguage === 'ko' ? `${name}(${meaning})`
          : ['zh', 'ja'].includes(responseLanguage) ? `${name}（${meaning}）` : `${name} (${meaning})`;
      introduced.add(name);
    } else if (segment.kind === 'code') {
      const match = value.match(fencedCode);
      if (!match) throw invalid('code-block');
      // A unique byte-identical body identifies the user's original complete fenced block.
      // 逐字节相同且来源唯一的主体，用于找到用户提供的完整原始围栏块。
      if (version >= 3) {
        const originals = [...new Set(codeBlocks.filter(code => code.match(fencedCode)?.[2] === match[2]))];
        if (originals.length === 1) value = originals[0];
      }
    } else if (segment.kind !== 'text' && segment.kind !== 'literal') throw invalid('segment-kind');
    if (!value) continue;
    // Add structure outside code bytes; legacy literals keep their original rendering.
    // 仅在代码字节之外补充结构，旧 literal 保持原有整理结果。
    if (rendered && (previousKind === 'code' || segment.kind === 'code')) {
      const breaks = rendered.match(/\n*$/)[0].length + value.match(/^\n*/)[0].length;
      rendered += '\n'.repeat(Math.max(0, 2 - breaks));
    } else if (version >= 2 && responseLanguage === 'es'
      && (previousKind === 'concept' && segment.kind === 'literal' && !/^[\s,.;:!?…)\]}»”’]/u.test(value)
        || previousKind === 'literal' && segment.kind === 'concept' && !/[\s([{¿¡«“‘]$/u.test(rendered))) {
      // Separate Spanish prose units without changing the quoted bytes or legacy records.
      // 分隔西语叙述中的相邻单元，不改引用字节或旧记录。
      rendered += ' ';
    }
    rendered += value;
    previousKind = segment.kind;
  }
  return rendered;
}

export function restoreStructuredHistory(request, provider) {
  const messages = request.messages.map(message => {
    if (message.role !== 'assistant' || message.source.provider !== provider) return message;
    const replay = message.source.replayState;
    const envelope = replay?.response.technicalEnglishCompanionEnvelope;
    if (envelope === undefined) return message;
    const texts = message.content.filter(block => block.type === 'text');
    if (envelope === null || ![1, 2, 3, envelopeVersion].includes(envelope.version) || typeof envelope.text !== 'string' || texts.length !== 1
      || envelope.version >= 3 && (!Array.isArray(envelope.codeBlocks) || envelope.codeBlocks.some(code => typeof code !== 'string' || !fencedCode.test(code)))
      || renderStructured(envelope.text, envelope.version, envelope.codeBlocks) !== texts[0].text) {
      throw new LlmError('Structured history does not match its saved visible text. 结构历史与已保存正文不匹配。', 'INVALID_REPLAY_STATE');
    }
    const { technicalEnglishCompanionEnvelope, ...nativeResponse } = replay.response;
    return { ...message,
      content: message.content.map(block => block.type === 'text' ? { ...block, text: envelope.text } : block),
      source: { ...message.source, replayState: { ...replay, response: nativeResponse } },
    };
  });
  return messages.every((message, index) => message === request.messages[index]) ? request : { ...request, messages };
}

export async function* renderStructuredOutput(stream, request) {
  // Buffer the internal envelope so neither display nor durable text sees raw JSON.
  // 缓冲内部对象，避免显示正文和持久化正文接收到原始 JSON。
  const chunks = [];
  for await (const chunk of stream) {
    request.signal?.throwIfAborted();
    chunks.push(chunk);
  }
  request.signal?.throwIfAborted();
  const finish = chunks.find(chunk => chunk.type === 'finish');
  if (!finish) throw invalid('missing-finish');
  if (['error', 'aborted', 'max-tokens'].includes(finish.reason.kind)) {
    for (const chunk of chunks) if (chunk.type === 'usage') yield chunk;
    const { replayState, ...terminal } = finish;
    yield terminal;
    return;
  }
  const texts = new Map();
  for (const chunk of chunks) {
    if (chunk.type === 'text-delta') texts.set(chunk.index, (texts.get(chunk.index) ?? '') + chunk.text);
    if (chunk.type === 'block-end' && chunk.block.type === 'text') texts.set(chunk.index, chunk.block.text);
  }
  if (!texts.size) {
    if (!chunks.some(chunk => chunk.type === 'block-end' && chunk.block.type === 'tool-call')) throw invalid('missing-content');
    yield* chunks;
    return;
  }
  if (texts.size !== 1 || finish.replayState?.response.kind !== 'pi-ai'
    || finish.replayState.response.version !== 2) throw invalid('text-layout-or-replay');
  const [index, text] = texts.entries().next().value;
  // Native context injections also use the user role; take the latest human-origin message.
  // 宿主注入的上下文也使用用户角色，因此按来源取得最后一条真实用户消息。
  const latestUser = request.messages.findLast(message => message.role === 'user'
    && (message.source === undefined || message.source.kind === 'user'));
  const sourceText = latestUser?.content.filter(block => block.type === 'text').map(block => block.text).join('\n') ?? '';
  const codeBlocks = [...sourceText.matchAll(/^(`{3,}|~{3,})[^\r\n]*\r?\n[\s\S]*?^\1[ \t]*(?=\r?$)/gm)].map(match => match[0]);
  const rendered = renderStructured(text, envelopeVersion, codeBlocks);
  let sent = false;
  // Native pi-ai text metadata contains item identity, while durable content owns the text.
  // 原生 pi-ai 文本元数据仅保存项目身份，正文以持久化内容为准。
  for (const chunk of chunks) {
    request.signal?.throwIfAborted();
    if (chunk.type === 'text-delta' && chunk.index === index) {
      if (!sent) yield { ...chunk, text: rendered };
      sent = true;
    } else if (chunk.type === 'block-end' && chunk.block.type === 'text') {
      yield { ...chunk, block: { ...chunk.block, text: rendered } };
    } else if (chunk.type === 'finish') {
      // Replay the model's original envelope instead of teaching the next turn plain-text output.
      // 回放模型原始结构，避免下一轮从整理后的历史学习普通正文格式。
      yield { ...chunk, replayState: { ...chunk.replayState, response: { ...chunk.replayState.response,
        technicalEnglishCompanionEnvelope: { version: envelopeVersion, text, codeBlocks },
      } } };
    } else yield chunk;
  }
}
