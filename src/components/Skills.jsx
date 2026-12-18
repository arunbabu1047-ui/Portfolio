import SectionTitle from './SectionTitle'
import { FiCloud, FiCode, FiGlobe, FiLayers, FiMonitor, FiRefreshCw, FiZap } from 'react-icons/fi'
import { SiBootstrap, SiCss, SiFigma, SiGit, SiGithub, SiGooglechrome, SiHtml5, SiJavascript, SiJson, SiMui, SiPostman, SiReact, SiReactrouter, SiTailwindcss } from 'react-icons/si'
import { VscCode } from 'react-icons/vsc'

const skillIcons = {
  'React.js': [SiReact, '#61dafb'],
  'JavaScript (ES6+)': [SiJavascript, '#f7df1e'],
  HTML5: [SiHtml5, '#e96b44'],
  CSS3: [SiCss, '#55a7ec'],
  'React Router': [SiReactrouter, '#ef6b76'],
  'Responsive Web Design': [FiMonitor, '#ffb98f'],
  'Material UI (MUI)': [SiMui, '#51b4fb'],
  'Tailwind CSS': [SiTailwindcss, '#52cfde'],
  Bootstrap: [SiBootstrap, '#a981e8'],
  'React Hooks': [SiReact, '#61dafb'],
  useState: [FiLayers, '#ffb98f'],
  useEffect: [FiRefreshCw, '#ffb98f'],
  useRef: [FiCode, '#ffb98f'],
  'REST APIs': [FiCloud, '#ffb98f'],
  'Fetch API': [FiGlobe, '#ffb98f'],
  JSON: [SiJson, '#f2f3f5'],
  'Async/Await': [FiZap, '#ffb98f'],
  Git: [SiGit, '#f57a59'],
  GitHub: [SiGithub, '#f2f3f5'],
  'VS Code': [VscCode, '#54a6eb'],
  Postman: [SiPostman, '#ff795c'],
  'Chrome DevTools': [SiGooglechrome, '#75bd89'],
  Figma: [SiFigma, '#f7947e'],
}

const Skill = ({ name }) => {
  const [Icon, color] = skillIcons[name] ?? [FiCode, '#ffb98f']
  return <li><Icon className="skill-icon" style={{ color }} aria-hidden="true" />{name}</li>
}

const Skills = ({ skills, techStack, tools }) => {
  const groups = [
    { title: 'Core frontend', items: skills },
    { title: 'UI & styling', items: techStack.uiStyling },
    { title: 'State & data', items: techStack.stateData },
    { title: 'Tools', items: tools },
  ]

  return (
    <section id="expertise" className="section section-expertise">
      <div className="container">
        <SectionTitle number="04" eyebrow="Expertise" title="The tools behind the work." description="A practical frontend toolkit for building, connecting, and refining web applications." />
        <div className="skill-grid">
          {groups.map((group, index) => (
            <div className="skill-group" key={group.title} data-reveal>
              <span className="skill-number">0{index + 1}</span>
              <h3>{group.title}</h3>
              <ul>{group.items.map((item) => <Skill key={item} name={item} />)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
