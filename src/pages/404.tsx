import { A, FlexCol, H1, P } from "@torthu/jacketui-components";

export default async function NotFoundPage() {
  return (
    <FlexCol variant="relaxed" className="items-center p-12 text-center">
      <title>Not found | Thune.io</title>
      <H1>404</H1>
      <P>This page could not be found.</P>
      <A href="/">Go to the front page</A>
    </FlexCol>
  );
}
