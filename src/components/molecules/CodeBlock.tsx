import { BaseComponent, type BaseComponentProps } from "@torthu/jacketui-base";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

export interface CodeBlockProps extends BaseComponentProps {
  language: string;
  code: string;
}

/** CodeBlock
 *
 * Use for a block of code, highlighted in the Atom One Dark theme.
 *
 * @param language the highlight.js language, such as "typescript"
 * @param as (default: "div") the element or component to render as
 * @returns ReactNode
 *
 * @example
 *   <CodeBlock language="javascript" code="const a = 1;" />
 */
export function CodeBlock({ language, code, as = "div", className = "", ...rest }: CodeBlockProps) {
  return (
    <BaseComponent
      as={as}
      className={`rounded-sm border border-l-2 border-slate-700 border-l-blue-500 shadow-sm ${className}`}
      {...rest}
    >
      <SyntaxHighlighter style={atomOneDark} language={language}>
        {code}
      </SyntaxHighlighter>
    </BaseComponent>
  );
}
