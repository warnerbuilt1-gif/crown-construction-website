import AudiencePage from '../components/AudiencePage'

const caseStudy =
  'Commercial foundations, slabs, and site work across Southwest Montana — call Neal with your plans for a bid.'

export default function Commercial() {
  return (
    <AudiencePage
      title="Commercial foundations and concrete in Montana | Crown Construction"
      description="Foundations, slabs, flatwork, and site concrete for commercial lots in Anaconda, Butte, and Southwest Montana. Crown Construction coordinates with your general contractor."
      path="/commercial/"
      h1="Commercial foundations and concrete in Montana"
      intro="Crown Construction builds foundations, slabs, flatwork, and related site work on commercial lots in Anaconda, Butte, and Southwest Montana. Crown Construction builds ICF foundations when the plans call for them. The crew coordinates timing with your general contractor."
      points={[
        {
          title: 'What we price',
          text: 'Crown Construction prices footings, foundation walls, slabs, flatwork, demolition, and site prep.',
        },
        {
          title: 'Crew on the lot',
          text: 'Neal walks the site and schedules the crew for excavation through pour and cleanup.',
        },
        {
          title: 'Coordination with the GC',
          text: 'Neal sets the sequence with the general contractor so the next trade can get on the building.',
        },
      ]}
      placeholder={caseStudy}
    />
  )
}
