import ventilation from '../../assets/home/ventilation.webp'
import plumbing from '../../assets/home/plumbing.webp'
import electrical from '../../assets/home/electrical.webp'
import finishing from '../../assets/home/finishing.webp'

export const services = [
  {
    title: 'HVAC & Ventilation',
    description: 'Installation, maintenance, chilled-water systems, DX systems, ventilation, equipment installation, testing and commissioning.',
    to: '/services/hvac-ventilation',
    photo: ventilation,
    width: 768,
    height: 512,
  },
  {
    title: 'Plumbing & Sanitary',
    description: 'Professional plumbing and sanitary installation works for residential, commercial and industrial applications.',
    to: '/services/plumbing-sanitary',
    photo: plumbing,
    width: 768,
    height: 512,
  },
  {
    title: 'Electrical Works',
    description: 'Electrical fitting and fixture repair, maintenance and related technical works.',
    to: '/services/electrical-works',
    photo: electrical,
    width: 768,
    height: 511,
  },
  {
    title: 'Technical & Finishing Works',
    description: 'False ceiling, light partitions, floor and wall tiling and associated technical services in accordance with project requirements.',
    to: '/services/technical-finishing',
    photo: finishing,
    width: 768,
    height: 512,
  },
]

export const strengths = [
  { icon: 'engineering', text: 'Experienced technical teams.' },
  { icon: 'checklist', text: 'Project-focused execution.' },
  { icon: 'shield', text: 'Safety and quality awareness.' },
  { icon: 'support', text: 'Responsive site support.' },
  { icon: 'groups', text: 'Capability to manage multiple work fronts and manpower requirements.' },
  { icon: 'calendar', text: 'Commitment to completing assigned works within agreed project schedules.' },
]
