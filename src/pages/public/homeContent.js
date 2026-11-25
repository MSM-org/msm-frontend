import ventilation from '../../assets/home/ventilation.webp'
import plumbing from '../../assets/home/plumbing.webp'
import electrical from '../../assets/home/electrical.webp'
import finishing from '../../assets/home/finishing.webp'

export const services = [
  {
    title: 'HVAC & Ventilation',
    description: 'Installation, maintenance, chilled-water systems, DX systems, ventilation, equipment installation, testing and commissioning.',
    to: '/services#hvac',
    photo: ventilation,
  },
  {
    title: 'Plumbing & Sanitary',
    description: 'Professional plumbing and sanitary installation works for residential, commercial and industrial applications.',
    to: '/services#plumbing',
    photo: plumbing,
  },
  {
    title: 'Electrical Works',
    description: 'Electrical fitting and fixture repair, maintenance and related technical works.',
    to: '/services#electrical',
    photo: electrical,
  },
  {
    title: 'Technical & Finishing Works',
    description: 'False ceiling, light partitions, floor and wall tiling and associated technical services in accordance with project requirements.',
    to: '/services#ceiling',
    photo: finishing,
  },
]

export const projects = [
  { capacity: '600 TR', title: 'Residential Building - Al Barsha, Dubai', system: 'Air-cooled Carrier chiller system - 600 TR' },
  { capacity: '585 TR', title: 'Residential Building - Al Quoz, Dubai', system: 'Air-cooled York chiller system - 585 TR' },
  { capacity: '387 TR', title: 'G+9 Building - Al Qusais, Dubai', system: 'Mitsubishi DX system with ventilation - 387 TR' },
  { capacity: '460 TR', title: 'Residential Building - Wadi Al Safa, Dubai', system: 'Carrier district-cooling system with ventilation - 460 TR' },
  { capacity: '380 TR', title: 'G+4+R Residential Building - Dubai South', system: 'Carrier district-cooling system with ventilation - 380 TR' },
  { capacity: '82 TR', title: 'G+1 Villa - Al Khawaneej, Dubai', system: 'Carrier DX system - 82 TR' },
]

export const strengths = [
  { icon: 'engineering', text: 'Experienced technical teams.' },
  { icon: 'checklist', text: 'Project-focused execution.' },
  { icon: 'shield', text: 'Safety and quality awareness.' },
  { icon: 'support', text: 'Responsive site support.' },
  { icon: 'groups', text: 'Capability to manage multiple work fronts and manpower requirements.' },
  { icon: 'calendar', text: 'Commitment to completing assigned works within agreed project schedules.' },
]
