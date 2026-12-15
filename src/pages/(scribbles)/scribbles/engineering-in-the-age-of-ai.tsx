import { FlexCol, FlexRow, Li, P, Section, SectionHeader, SubText } from "@torthu/jacketui-components";
import { DateDisplay, ScribbleHeader } from "@/components";

export default function EngineeringInTheAgeOfAI() {
  return (
    <FlexCol as="article" variant="loose">
      <title>Engineering in the age of AI: evolving into an agent tech lead | Thune.io</title>
      <meta name="description" content="Going from programmer to agent tech lead: intent, taste, constraints and foundation." />
      <ScribbleHeader
        subline={
          <FlexRow variant="tight">
            <SubText as="span">Published</SubText>
            <DateDisplay date={new Date("2026-12-09")} />
          </FlexRow>
        }
      >
        Engineering in the age of AI: evolving into an agent tech lead
      </ScribbleHeader>

      <Section>
        <P>
          My days of programming are coming to an end. I have enjoyed thinking about the minutiae of
          functions, of modules, of applications. I have spent years drifting in and out of the flow
          state. I have delivered applications, I have delivered libraries. I have been a
          programmer, a tech lead and an architect. Now, with the advent of LLMs, it is time to
          evolve.
        </P>
        <P>
          I believe the first step is to graduate from being a programmer into being an agent tech
          lead. This means defining what you want your programmer agents to do and how they should
          achieve it. It also means letting go of a lot of the programmer personality, however
          painful it might be (and trust me, it pains me to admit this to myself).
        </P>
        <P>Your product is made in layers.</P>
        <P>
          Some relate to your opinions, and clearly defining them are paramount to a good end-state:
        </P>
        <ul>
          <Li>Intent: what did you intend to make.</Li>
          <Li>Taste: your taste as a tech lead; what constitutes good and what constitutes bad.</Li>
        </ul>
        <P>
          Some relate to the agent&apos;s execution, these can be refined and replaced as you go,
          but being constrained and focused helps both you and your agents:
        </P>
        <ul>
          <Li>
            Constraints: what is allowed, what do we want to do, how should the things be done.
          </Li>
          <Li>Foundation: which building blocks are available to the agents.</Li>
        </ul>
      </Section>

      <Section>
        <SectionHeader>Foundation</SectionHeader>
        <P>The foundations on which your agent builds things matter a lot.</P>
        <P>
          As before, the libraries and tools you bring in will have potentially decades of edge-case
          handling and bug fixes that your agent could potentially introduce itself if remaking
          everything from scratch.
        </P>
        <P>
          It is the old &quot;not invented here syndrome&quot; adage, avoid having your agents
          invent everything in every project. Make a set of tools, your own kitchen sink of
          components, your own set of trusted libraries, and make your agent build on top of them.
        </P>
        <P>
          When encountering new problems, do sessions where you look at alternatives. If nothing
          ready-made fits your fancy, do a session with agents where you design and implement a new
          primitive that will be used later on.
        </P>
        <P>
          Agents are great at refactoring and migrating to new patterns and libraries. You do not
          need to get the primitives in your foundation perfect the first time.
        </P>
      </Section>

      <Section>
        <SectionHeader>Constraints</SectionHeader>
        <P>
          Your agent can and will take shortcuts. Use the old constraints mindset: introduce
          linters, tests, fallow scores. Also: disallow your agent from creating new primitives in
          your fundament by itself. Your agent should use your preferred libraries, your preferred
          component libraries. It should stop and ask you if there are missing pieces, not invent
          ones by itself.
        </P>
        <P>
          Your agent does not get angry, it does not get tired. It likes harnesses and clear cut
          requirements.
        </P>
      </Section>

      <Section>
        <SectionHeader>Taste</SectionHeader>
        <P>Your taste as a product engineer comes in several forms.</P>
        <P>
          You have thoughts about architecture. Which language to use, which foundations to use,
          which constraints to enforce.
        </P>
        <P>
          You also have thoughts about software engineering practices. Do you use Results, do you
          use try-catch, how are API-calls handled. How does retry-policies work. How do you handle
          configurations, secrets, environments.
        </P>
        <P>
          You have visual taste. What does it look like. How does it feel. How long are animations.
          How do you surface errors. How can you recover from them.
        </P>
        <P>
          Your style and your taste should impact the agent&apos;s style and taste. By creating the
          foundations and the constraints you should be able to make generated code look a lot like
          your ideal version of code. Agents should create understandable code, the interfaces
          between modules should be designed.
        </P>
      </Section>

      <Section>
        <SectionHeader>Intent</SectionHeader>
        <P>
          We used to do a lot of things to cover intent. We wrote specifications, created sketches.
          We make proof of concepts. We discussed features in planning meetings. We considered
          alternatives, read the docs, tried things, kept up with changes.
        </P>
        <P>
          As for how intent can be communicated clearly to agents I feel like the jury is still out.
          Some swear by ADRs, some create large phased Plan.md files. Some create factories where
          errors, user feedback and long interview sessions define the agent loop input.
        </P>
        <P>
          The only thing I know is that a well-defined set of fundamental primitives backed up by a
          strict harness leads to better application code. Defining these things define how you want
          the code to look, and how, at an application level, you want the pieces to fit together.
        </P>
        <P>
          By forcing the agent to use pre-made things, and to focus on new modules when needed,
          I&apos;ve managed to reduce the amount of tokens needed to create new things. I&apos;ve
          also experienced that the output is better, more concise, consistent and understandable.
        </P>
      </Section>

      <Section>
        <SectionHeader>Takeaways</SectionHeader>
        <ol>
          <Li variant="decimal">Create your own stack.</Li>
          <Li variant="decimal">
            When solving problems, think in primitives that will go into your foundation.
            <ul>
              <Li>
                When introducing things into your foundation: consider alternatives, measure
                consequences.
              </Li>
              <Li>
                Make decisions that make your system more understandable - you own the lego pieces
                and the end product, the agent builds and tries out things tirelessly
              </Li>
            </ul>
          </Li>
          <Li variant="decimal">
            Force your agents to use your foundations.
            <ul>
              <Li>Linters</Li>
              <Li>Tests</Li>
              <Li>Fallow</Li>
              <Li>Review skills</Li>
            </ul>
          </Li>
          <Li variant="decimal">Ensure the system is designed and understood.</Li>
        </ol>
        <P>
          This year everything changed. My world as a tech worker, specifically as a programmer,
          broke. It is time to admit that things are not going back to normal. Let&apos;s lean into
          the pain of change, to focus on the possibilities and to evolve into something new.
        </P>
      </Section>
    </FlexCol>
  );
}
