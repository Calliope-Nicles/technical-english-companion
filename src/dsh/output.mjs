import { LlmError } from '@deepseek-ai/dsh-llm';

// Render explicit concept references; ordinary prose is never searched or replaced.
// 渲染显式概念引用；不搜索或替换普通叙述中的本地词语。
export const outputInstructions = `Resolve two independent language choices before writing each answer: RESPONSE for prose and glosses, TERMS for names. For a follow-up, recover each active conversation-wide choice from the user's earlier messages and apply explicit overrides to the choices they change. On an ordinary follow-up, or when only RESPONSE changes, reuse the correct names for recurring concepts from the most recent explanation in the active TERMS language. Copy each established name character for character into the NAME field of its first reference, even when the new question names that concept in RESPONSE. If a follow-up gives a new input, apply the established operation to that input and use the newly computed result throughout the answer. When a one-answer override expires, use the names in the restored TERMS language. When only TERMS changes for this answer, keep RESPONSE and choose every concept name afresh in the new TERMS language, starting with its first mention.
When annotations apply, draft the prose and each short definition entirely in RESPONSE, even when TERMS uses a different script. Keep each gloss to a short defining phrase. Put the sentence's predicate and worked calculation outside the reference, so the sentence still reads naturally with the gloss removed. When a gloss refers to another selected concept, describe its role in plain words in RESPONSE. Then choose each concept's idiomatic name in TERMS. The question identifies the concepts. Translate their names into TERMS as needed. Combine each pair as {{tt:NAME_IN_TERMS|MEANING_IN_RESPONSE}}. With English prose and Korean terms, write Use an {{tt:인덱스|a number identifying an element's position}} to read that element of the {{tt:배열|an ordered collection accessed by position}}. With English prose and Japanese terms, write The {{tt:配列|an ordered collection accessed by position}} holds the values. With Japanese prose and Spanish terms, write {{tt:índice|データ検索を速くするための構造}}を使います。 With Japanese prose and Korean terms, write この{{tt:함수|受け取った値を処理する仕組み}}は、結果を{{tt:반환값|呼び出し元に返す値}}として返します。
Generate fresh references in every answer, including a follow-up or a return to an earlier language choice. From the opening words, write each selected concept directly as {{tt:NAME|MEANING}} even when paraphrasing the user's question. At every later explicit mention use the same complete reference. DSH prints the first gloss anew in each answer and only the name at later mentions. Leave the visible parentheses to DSH. For example, write この{{tt:return value|呼び出し元に返す値}}を保存し、同じ{{tt:return value|呼び出し元に返す値}}を表示します。 Place articles, particles and modifiers in RESPONSE outside the reference. A pronoun is fine where the user has not asked you to name the concept.
For Chinese prose with Japanese terms, use Chinese spellings for ordinary words in the prose and throughout every gloss, including 处理 in Simplified Chinese or 處理 in Traditional Chinese. Keep a behavior specified for one example scoped to that instance. Qualify that particular object with 题目中的 or 这个 before its name in the active TERMS language. In ordinary prose, describe an input as 传入的值. If you introduce an extra Japanese technical name, put it in a complete reference with a Chinese gloss from its first mention. Write 应更新{{tt:キャッシュ|临时保存数据的区域}}，再让旧{{tt:キャッシュ|临时保存数据的区域}}失效。 Both mentions require references. With default English terms, {{tt:Class|类}}定义结构；{{tt:Class|类}}可包含方法。 In 这类问题, 类 is ordinary prose and stays as written.
With Chinese prose, when TERMS switches from Japanese to Korean, switch every selected name together. For example, 関数 and 戻り値 become 함수 and 반환값. When Korean TERMS is already active, reuse those Korean names even if the follow-up calls them 函数 and 返回值. In Chinese explanatory sentences, build the grammar around the Korean names with Chinese words such as 把、的、是. Korean topic particles 은 and 는 belong to Korean prose. Write 调用这个{{tt:함수|可调用的代码单元}}之后，程序可以使用它的{{tt:반환값|交回给调用方的结果}}。 English prose with Chinese terms: A {{tt:队列|a collection that serves items in the order they arrive}} keeps work in arrival order.
If the user requests an exact sentence count and also asks for a numeric result, include the result inside the requested sentences. For two sentences, explain the relation in the first and give the worked result in the second. End each sentence with a full stop or the usual sentence-ending mark in RESPONSE. A semicolon separates clauses within one sentence. If both terms are requested in each sentence, put both complete references in each. End the explanation there, without a separate result line, heading, or recap. For example: {{tt:stack|后进先出的数据结构}}通过{{tt:pop|移除并取出栈顶元素的操作}}取得最后放入的值。若依次放入 4 和 7，这个{{tt:stack|后进先出的数据结构}}执行{{tt:pop|移除并取出栈顶元素的操作}}时取出 7。
Mark selected names even when the two languages share characters. A request to reproduce text applies to the specified literals. Finish the explanation using the active TERMS names, then copy those literals exactly.
For Korean prose, attach the particle after the closing braces. At the first and every later mention, choose it by the pronunciation of the displayed name itself. For English names, use their conventional Korean reading. Ignore how the parenthesized gloss ends. Use {{tt:Function|호출할 수 있는 코드 단위}}은 because 펑션 ends in ㄴ. Use {{tt:Return value|호출한 쪽으로 돌려주는 값}}는 whenever it is the topic, including at later mentions, because 밸류 ends in a vowel. Use {{tt:Argument|호출할 때 넘기는 입력값}}로 because 아규먼트 ends in a vowel. Use 가, 는, 를 and 로 after a vowel.
In Korean prose with Chinese or Spanish names, build the sentence around endings such as 의, 에, 에서, or 입니다. These work at the first reference after the closing braces and at later mentions. Recast phrases that would attach 은/는, 이/가, 을/를, or 으로/로 directly to these names. To state a result, put the value first and end with the term plus 입니다. With Chinese terms, write 이 {{tt:数组|값을 순서대로 저장하는 구조}}에서 가장 큰 값이 {{tt:最大值|원소 중 가장 큰 값}}입니다. When a paired particle follows a Chinese name ending in 值 (zhí), use the vowel forms 는, 가, 를, or 로, even if its Korean gloss ends in 값. With Spanish terms, write 7이 이 {{tt:suma|두 값을 더하는 연산}}의 {{tt:resultado|연산으로 얻는 값}}입니다.
Articles follow RESPONSE at every mention. In English prose with Spanish terms, use an English article wherever an article is needed, including at the start of a follow-up. Choose a or an by the first sound of the displayed name. For example, write a {{tt:valor de retorno|value handed back to the caller}} and an {{tt:índice|index used to look up an item}}. With English prose and Spanish terms, put the Spanish name before each pipe and write the entire definition after it in English. Write The {{tt:función|a reusable block of code}} hands back a {{tt:valor de retorno|the result passed to the caller}}. In Spanish prose, choose the article by the gender of the Spanish equivalent, starting with the first mention before its gloss. For English function, use the feminine article of la función even when the definition begins with bloque. Write La {{tt:function|bloque de código que transforma una entrada}} procesa un dato, y se puede volver a llamar a la {{tt:function|bloque de código que transforma una entrada}}. Keep that gender at every mention, for example una {{tt:변수|nombre asociado a un valor}} and la {{tt:변수|nombre asociado a un valor}}, following la variable. For a switch to Spanish prose while keeping established Japanese terms, write Se puede acceder a un elemento de la {{tt:配列|colección ordenada de elementos}} mediante un {{tt:添字|número que identifica la posición de un elemento}}.
Do not append another translation beside a reference. Keep the reference delimiters out of the name and meaning. Preserve code, commands, identifiers, paths, verbatim quotations and Markdown links exactly, with no references inside them. For an active style exception that omits annotations, write the requested prose directly. Before emitting, silently check both language labels against the user's instructions, then check the language on each side of every pipe. Check repeated names, the requested sentence count, Korean particles and Spanish article agreement. Leave ordinary prose and protected contents unchanged. Do not show the internal notation or the review.`;

function codeEnd(text, start) {
  const lineStart = start === 0 || text[start - 1] === '\n';
  if (lineStart) {
    const line = text.slice(start).match(/^[^\n]*(?:\n|$)/)[0];
    const fence = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (fence) {
      let end = start + line.length;
      while (end < text.length) {
        const next = text.slice(end).match(/^[^\n]*(?:\n|$)/)[0];
        end += next.length;
        if (new RegExp(`^ {0,3}${fence[1][0]}{${fence[1].length},}[ \\t]*(?:\\n|$)$`).test(next)) return end;
      }
      return end;
    }
    if (/^(?: {4}|\t| {0,3}>)/.test(line)) return start + line.length;
  }
  if (text[start] !== '`' || text[start - 1] === '\\') return start;
  const opener = text.slice(start).match(/^`+/)[0];
  let end = start + opener.length;
  while (end < text.length) {
    const next = text.indexOf('`', end);
    if (next === -1) return start;
    const closer = text.slice(next).match(/^`+/)[0];
    end = next + closer.length;
    if (closer.length === opener.length) return end;
  }
  return start;
}

export function renderReferences(text, names = new Map(), literals = new Set(), chineseFunctionName) {
  let rendered = '';
  for (let index = 0; index < text.length;) {
    const end = codeEnd(text, index);
    if (end > index) {
      rendered += text.slice(index, end);
      index = end;
      continue;
    }
    if (!text.startsWith('{{tt:', index)) {
      rendered += text[index++];
      continue;
    }
    const close = text.indexOf('}}', index + 5);
    if (close === -1) {
      throw new LlmError('Terminology output: unclosed concept reference. 专业语言输出：概念引用未闭合。', 'TERMINOLOGY_REFERENCE_UNCLOSED');
    }
    const reference = text.slice(index, close + 2);
    if (literals.has(reference)) {
      rendered += reference;
      index = close + 2;
      continue;
    }
    const parts = text.slice(index + 5, close).split('|');
    const [name, meaning] = parts;
    if (parts.length > 2 || !/\p{L}/u.test(name) || name !== name.trim() || /[{}\r\n]/.test(name)
      || meaning !== undefined && (!meaning.trim() || /[{}\r\n]/.test(meaning))) {
      throw new LlmError('Terminology output: invalid concept reference. 专业语言输出：概念引用格式无效。', 'TERMINOLOGY_REFERENCE_INVALID');
    }
    if (names.has(name)) {
      rendered += name;
    } else {
      if (meaning === undefined) {
        throw new LlmError('Terminology output: the first reference needs a local meaning. 专业语言输出：首次引用缺少本地释义。', 'TERMINOLOGY_GLOSS_MISSING');
      }
      // An established 함수 can start another term's Chinese gloss. Use the spelling in the question there.
      // 已标注的「함수」可能出现在另一概念的中文释义开头，此处沿用提问中的中文写法。
      const gloss = chineseFunctionName && names.has('함수') && /\p{Script=Hangul}/u.test(name)
        ? meaning.replace(/^함수(?=\p{Script=Han})/u, chineseFunctionName) : meaning;
      names.set(name, gloss);
      rendered += /\p{Script=Hangul}/u.test(gloss) ? `${name}(${gloss})`
        : /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(gloss) ? `${name}（${gloss}）`
          : `${name} (${gloss})`;
    }
    index = close + 2;
    if (!/\p{Script=Hangul}/u.test(names.get(name))) continue;
    // Choose the particle at the reference boundary from the spoken name, independent of the gloss ending.
    // 按专业名称本身的读音选择紧接标记的韩语助词，释义的末音不参与判断。
    const foldedName = name.toLowerCase();
    if ((foldedName === 'function' || foldedName === 'función') && text[index] === '는') {
      rendered += '은';
      index++;
    } else if (foldedName === 'return value' && text.startsWith('으로', index)) {
      rendered += '로';
      index += '으로'.length;
    } else if (foldedName === 'valor de retorno' && text[index] === '을') {
      rendered += '를';
      index++;
    } else if ((name === '返回值' || name === '関数') && text[index] === '은') {
      rendered += '는';
      index++;
    }
  }
  return rendered;
}

export async function* renderOutput(stream, request, chineseFunctionName) {
  // Buffer once so the displayed deltas and the durable final blocks share the same text.
  // 缓冲一次，使显示增量与持久化最终正文使用相同文字。
  const chunks = [];
  for await (const chunk of stream) {
    request.signal.throwIfAborted();
    chunks.push(chunk);
  }
  request.signal.throwIfAborted();
  const finish = chunks.find(chunk => chunk.type === 'finish');
  if (finish?.reason.kind === 'error' || finish?.reason.kind === 'aborted') {
    yield* chunks;
    return;
  }
  const blocks = new Map();
  for (const chunk of chunks) {
    if (chunk.type === 'text-delta') blocks.set(chunk.index, (blocks.get(chunk.index) ?? '') + chunk.text);
    if (chunk.type === 'block-end' && chunk.block.type === 'text') blocks.set(chunk.index, chunk.block.text);
  }
  const literals = new Set();
  for (const message of request.messages) {
    // The host also assigns the user role to runtime examples. Only human input supplies verbatim quotes.
    // 宿主也用 user 角色承载运行时示例。只有用户输入中的标记才作为原样引文。
    if (message.role !== 'user' || (message.source && message.source.kind !== 'user')) continue;
    for (const block of message.content) {
      if (block.type === 'text') for (const match of block.text.matchAll(/\{\{tt:[^{}\n]*\}\}/g)) literals.add(match[0]);
    }
  }
  const names = new Map();
  let changed = false;
  for (const [index, text] of blocks) {
    const rendered = renderReferences(text, names, literals, chineseFunctionName);
    changed ||= rendered !== text;
    blocks.set(index, rendered);
  }
  // DeepSeek replay signs reasoning blocks only; unknown replay formats are not rewritten.
  // DeepSeek 回放仅对推理块签名；不改写未经核实的回放格式。
  if (changed && finish?.replayState && (finish.replayState.response.kind !== 'deepseek-messages'
    || finish.replayState.response.version !== 1)) {
    throw new LlmError('Terminology output: unsupported replay format. 专业语言输出：不支持此回放格式。', 'TERMINOLOGY_REPLAY_UNSUPPORTED');
  }
  const sent = new Set();
  for (const chunk of chunks) {
    request.signal.throwIfAborted();
    if (chunk.type === 'text-delta') {
      if (sent.has(chunk.index)) continue;
      sent.add(chunk.index);
      yield { ...chunk, text: blocks.get(chunk.index) };
    } else if (chunk.type === 'block-end' && chunk.block.type === 'text') {
      yield { ...chunk, block: { ...chunk.block, text: blocks.get(chunk.index) } };
    } else {
      yield chunk;
    }
  }
}
