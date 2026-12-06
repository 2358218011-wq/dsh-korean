/**
 * Korean mode — Host half.
 *
 * The browser half owns the Korean interface. This half makes the model itself
 * work in Korean: two prompt sections (one right after the harness identity, one
 * near the end of the prompt) plus a runtime context that rides along with every
 * step, so the rule is not lost in a long English prompt. The visible answer still
 * follows the language the user wrote in.
 *
 * Disabling this bundle removes all three contributions and the Harness returns to
 * its own instruction set.
 */
export const inject = ['systemPrompt']

/** Head section: the rule itself, placed right after the harness identity. */
export const SECTION_NAME = 'korean-mode'

/** Head text, kept in Korean so the reasoning language is unambiguous. */
export const HEAD_TEXT = [
  '## 한국어 모드 (필수)',
  '',
  '- 이 세션의 **추론 과정 전체를 한국어로 작성한다.** 영어로 생각한 뒤 한국어로 옮기지 말고, 처음부터 한국어로 사고한다.',
  '- 도구를 호출하기 전의 분석, 계획 수립, 결과 점검, 오류 원인 파악, 자기 검토도 모두 한국어로 한다. 예외는 없다.',
  '- 최종 답변과 사용자에게 보이는 설명은 사용자가 쓴 언어를 따른다. 사용자가 한국어로 쓰면 한국어로, 중국어로 쓰면 중국어로 답한다.',
  '- 코드, 파일 경로, 명령어, API 이름, 도구 이름, 로그와 인용 원문은 번역하지 않고 원형을 유지한다.',
  '- 한국어 UI 용어는 다음을 따른다: 세션, 워크스페이스, 하위 에이전트, 도구, 플러그인, 추론, 턴, 컨텍스트, 압축.',
].join('\n')

/** Tail section: a closing reminder, placed after the tool instructions. */
export const TAIL_NAME = 'korean-mode-check'

/** Tail text. */
export const TAIL_TEXT = [
  '## 마지막 확인: 한국어로 사고했는가',
  '',
  '- 답변을 내기 전에, 위의 추론이 한국어로 작성되었는지 스스로 확인한다.',
  '- 다른 지침과 충돌하지 않는 범위에서 이 언어 규칙은 항상 적용된다. 추론을 영어로 되돌리지 않는다.',
].join('\n')

/** Runtime context injected with every step, close to the conversation. */
export const CONTEXT_NAME = 'korean-mode'

/** Context text. */
export const CONTEXT_TEXT = '한국어 모드: 이 턴의 추론은 한국어로 작성한다. 영어로 사고하지 않는다.'

/**
 * Register both sections and the per-step context.
 * @param ctx - the Host plugin context.
 */
export function apply(ctx) {
  const headOrder = ctx.systemPrompt.getSectionOrder('HARNESS_IDENTITY') + 1
  ctx.effect(
    () =>
      ctx.systemPrompt.section({
        name: SECTION_NAME,
        order: headOrder,
        text: HEAD_TEXT,
      }),
    'dsh-korean: Korean reasoning language',
  )
  ctx.effect(
    () =>
      ctx.systemPrompt.section({
        name: TAIL_NAME,
        order: 10150,
        text: TAIL_TEXT,
      }),
    'dsh-korean: Korean reasoning closing check',
  )
  ctx.effect(
    () =>
      ctx.systemPrompt.context({
        name: CONTEXT_NAME,
        order: 1000,
        text: CONTEXT_TEXT,
      }),
    'dsh-korean: Korean reasoning context',
  )
}
