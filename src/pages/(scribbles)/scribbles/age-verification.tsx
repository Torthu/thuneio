import { A, P, ReferenceSection, type ReferenceEntry } from "@torthu/jacketui-components";
import { ScribbleHeader } from "@/components";

const furtherReading: ReferenceEntry[] = [
  "https://en.wikipedia.org/wiki/Zero-knowledge_proof",
  "https://ageverification.dev",
  "https://www.ageuk.org.uk/countydurham/about-us/news/articles/2025/age-verification-for-online-safety/",
].map((url) => ({
  note: (
    <A variant="external" href={url} className="wrap-anywhere">
      {url}
    </A>
  ),
}));

export default function Page() {
  return (
    <>
      <title>Age verification in the EEA | Thune.io</title>
      <meta name="description" content="Personal website of Torstein Thune" />
      <ScribbleHeader>Age verification in the EEA</ScribbleHeader>

      <P>
        I&apos;m not necessarily opposed to having an age check mechanism but it
        needs to be in the form of zero-knowledge proof (ZKP) as opposed to the
        dystopian joke they implemented in the UK (Online Safety Act 2025).
      </P>
      <P>
        With ZKP you would have some sort of government issued cryptographically
        signed identity that would be able to tell PornHub et al. they you are
        indeed over 18 without them learning anything else about you.
        Implemented properly it would also mean that the government won&apos;t
        know that you have proved to PornHub that you are over 18.
      </P>
      <P>
        Ideally such proof would come in such a form that it is easy to use,
        without requiring government mandated apps.
      </P>
      <P>
        eID with ZKP could also serve other purposes that we use centralised
        authentication and authorisation providers for today. For instance, a
        local newspaper could use eID ZKP to verify that you are a human and
        from the relevant country before letting you comment on news articles or
        post opinion pieces (making life much more difficult for foreign
        influencers and bots). I&apos;m sure there&apos;s a plethora of similar
        use cases.
      </P>
      <P>
        ZKP is on the roadmap for the EC&apos;s age verification system, but
        I&apos;d argue that the age verification mechanism - and hence the law -
        isn&apos;t ready for implementation before a ZKP mechanism is in place.
      </P>

      <ReferenceSection labels={{ heading: "Further reading" }} entries={furtherReading} />
    </>
  );
}
