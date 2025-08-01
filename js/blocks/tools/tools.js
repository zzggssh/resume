import './tools.css'

import logoIllustrator from '/logos/logoAdobeIllustrator.svg'
import logoPhotoshop from '/logos/logoAdobePhotoshop.svg'
import logoPremiere from '/logos/logoAdobePremiere.svg'
import logoChatGPT from '/logos/logoChatGPT.svg'
import logoCopilot from '/logos/logoCopilot 1.svg'
import logoFigma from '/logos/logoFigma.svg'
import logoFramer from '/logos/logoFramer.svg'
import logoMeet from '/logos/logoMeet.svg'
import logoMidjourney from '/logos/logoMidjourney.svg'
import logoNotion from '/logos/logoNotion.svg'
import logoWebflow from '/logos/logoWebflow.svg'
import logoWordpress from '/logos/logoWordpress.svg'
import logoZapier from '/logos/logo.svg'

const fields = [
  {
    title: 'Design',
    logos: [logoFigma, logoFramer, logoIllustrator, logoPhotoshop]
  },
  {
    title: 'AI & Automation',
    logos: [logoChatGPT, logoCopilot, logoZapier, logoMidjourney]
  },
  {
    title: 'No-code & Web',
    logos: [logoWebflow, logoWordpress, logoNotion, logoPremiere, logoMeet]
  }
]

const elements = fields.map(field => {
  const logos = field.logos.map(logo => `<img class='tools-logo' src='${logo}'/>`).join('')
  return `<li class='tools-item main-bg' data-title='${field.title}'>${logos}</li>`
})

export function createToolsBlock() {
  return `
    <section class='tools extra-bg section'>
      <h2 contenteditable data-key='tools.title'>Tools</h2>
      <ul class='tools-list'>${elements.join('')}</ul>
    </section>
  `
}