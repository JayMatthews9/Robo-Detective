import { Container, Box, Title, Text, List, ListItem, Divider, Button } from "@mantine/core";
import { SideBar } from "../components/sideMenu";
import { Jua } from "next/font/google";
import classes from "../css/ForParents.module.css";
import Link from "next/link";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

// You can also swap `content` to JSX if you want rich HTML here
const SECTIONS = [
  {
    title: "Everything About AI",
    content: (
      <div>
        <p>You've most likely heard of ChatGPT and Copilot: examples of what is 
          known as Generative AI. They are applications that predict the next word 
          to display, which on the surface makes it a fun and intelligent chatbot. 
          It is trained by feeding it content from all kinds of media: online 
          conversations, essays, books, images, videos… you name it. Algorithms 
          allow it to adjust to positive and negative feedback given to its output 
          to optimise the program. This training means it can be applied to just 
          about any task you can think of.
        </p>
        <p>Unfortunately, this means it can be used as both a positive and negative 
          force. A study by KPMG and The University of Melbourne in 2025 found 
          that of the 50% of Australians that use AI regularly, 78% are concerned 
          about its negative impacts (KPMG, 2025a). If you're in this group of 
          distrustful people, you're not alone.
        </p>
        <p>In sum, if you're not familiar, AI can produce:</p>
        <ol>
          <li>Convincing conversations</li>
          <li>Natural language messages</li>
          <li>Contrived images</li>
          <li>Fake videos</li>
          <li>'Deepfake' videos designed to replicate someone's likeness</li>
          <li>Scripts for online spam</li>
          <li>Advice for everyday requests.</li>
        </ol>
      </div>
    ),
  },
  {
    title: "Online Safety and Your Kids",
    content: (
      <div>
        <p>In 2020, 46% of children aged 6 to 13 had used a mobile phone, 
          with 33% of children having owned one (ACMA, 2020). Meanwhile, 
          Esafety Australia conducted a survey with 3,4454 Australian children 
          between 10-15 and found about 3 in 4 kids had seen harmful content 
          online (eSafety Commissioner, 2025).</p>
        <p>That’s a lot of numbers – but the main takeaway is that children 
          are more exposed to every kind of threat on the internet the moment 
          they start exploring. One of the primary forms of this is 
          misinformation, often spread by AIs.</p>
        <p>That said, schools are trying to educate students on AI. The Australian 
          Department of Education has published a framework aiming to manage privacy, 
          security, and ethical problems that come with AI. Robo Detective hopes to 
          aid initiatives such as this by providing kids tools to spot AI generated 
          content online.</p>
        <h3>
          <i>
            “responding to the risks… arising from generative AI technologies is a 
            national education priority.” 
          </i>
          <p>   – Department of Education. (Department of Education, 2023)</p>
        </h3>
        <p>Explore more statistics on kids and technology on the Analytics page.</p>
        <div className={classes.button}>
          <Button
              size="lg"
              component={Link}
              href="/analytics"
              radius="md"
              variant="filled"
              color="roboBlue.5"
            >
              To Analytics
          </Button>
        </div>
      </div>
    ),
  },
  {
    title: "What Parents can Do",
    content: (
      <div>
        <p>
          AI is a powerful tool, but the good news is that with basic 
          literacy and awareness, kids can learn to safeguard themselves 
          from being fooled by misleading content online.
        </p>
        <p>
          Robo Detective’s lessons are designed to give children tips as 
          they guess whether text or image content is AI generated or not. 
          Improving their score takes practice and is difficult, but the 
          strongest takeaway is for them to apply a level of caution with 
          anything they interact with.
        </p>
        <p>
          You can access the lessons from the Dashboard.
        </p>
        <Button
              className={classes.button}
              size="lg"
              component={Link}
              href="/dashBoard"
              radius="md"
              variant="filled"
              color="roboBlue.5"
            >
              To Dashboard
          </Button>
        <p>
          Some other resources that may be useful:
        </p>
        <p>ChildSafe.org: <a href="https://www.childsafe.org.au/help-for-families/e-safety-online/">
        https://www.childsafe.org.au/help-for-families/e-safety-online/</a></p>
        <ul>
          <li>Report online harm</li>
          <li>Training resources</li>
          <li>Specialised support for families</li>
        </ul>
        <p>eSafety Comissioner: <a href="https://www.esafety.gov.au/ ">
        https://www.esafety.gov.au/ </a></p>
        <ul>
          <li>Official Australian government information</li>
          <li>Find the latest apps kids are using</li>
        </ul>
      </div>
    ),
  },
  {
    title: "References",
    content: (
      <div>
        <p>ACMA. (2020). Kids and mobiles: how Australian children 
          are using mobile phones. ACMA.gov.au. 
          <a href="https://www.acma.gov.au/publications/2020-12/report/
          kids-and-mobiles-how-australian-children-are-using-mobile-phones">
            https://www.acma.gov.au/publications/2020-12/report/kids-and-mobiles-
            how-australian-children-are-using-mobile-phones</a>.</p>
        <p>Department of Education. (2023). Australian Framework for Generative 
          Artificial Intelligence in Schools. Department of Education. 
          <a href="https://www.education.gov.au/schooling/resources/australian-framework
          -generative-artificial-intelligence-ai-schools">https://www.education.gov.au/
          schooling/resources/australian-framework-generative-artificial-intelligence-
          ai-schools.</a></p>
        <p>eSafety Commissioner. (2025). The online experiences of children in Australia. 
          eSafety.gov.au. <a href="https://www.esafety.gov.au/research/the-online-
          experiences-of-children-in-australia">https://www.esafety.gov.au/research/the-online
          -experiences-of-children-in-australia</a>.</p>
        <p>KPMG. (2025a, April 29). Global study reveals Australia lags in trust of AI 
          despite growing use. KPMG.com. <a href="https://kpmg.com/au/en/media/media-releases
          /2025/04/global-study-reveals-australia-lags-in-trust-of-ai-despite-growing
          -use.html">https://kpmg.com/au/en/media/media-releases/2025/04/global-study-
          reveals-australia-lags-in-trust-of-ai-despite-growing-use.html</a>.</p>
      </div>
    ),
  },
];

export default function forParents() {
  return (
      <div style={{ display: "flex", flex: 1 }}>
        <SideBar />
        <Container size="lg" className={classes.page}>
          <Box mb="md">
            <Title c="roboTurquoise.6" order={1} className={`${jua.className} ${classes.headerTitle}`}>
              Information for Parents
            </Title>
            <Divider size="4px" color="roboTurquoise.5"/>
            <div className={classes.headerSub}>
              <p>As a parent, if you're concerned about your children's 
                future and how technology might impact them, you're not alone.
              </p>
              <p>This page is dedicated to clearing the water and cutting through 
                the noise. What's worth worrying about with your child's online 
                behaviour, and what's not? What exactly <i>is</i> AI, anyway?
              </p>
              <p>You will learn:</p>
              <p>    1. What AI is, and how it is fitting into society</p>
              <p>    2. How online safety is more important than ever for children</p>
              <p>    3. What you can do about it.</p>
            </div>
          </Box>
          <div className={classes.stack}>
            {SECTIONS.map((s, i) => (
              <details
                key={s.title}
                className={classes.item}
              >
                <summary className={`${jua.className} ${classes.summary}`}>
                  <span className={classes.summaryText}>{s.title}</span>
                  <span aria-hidden className={classes.chevron} />
                </summary>

                {/* Smoothly animated content wrapper */}
                <div className={classes.content}>
                  <div className={classes.panelInner}>{s.content}</div>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </div>
      
  );
}