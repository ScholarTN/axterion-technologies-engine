/**
 * Selected work.
 *
 * Every project needs a title, category, summary, scope and service, plus either
 * `image` (a screenshot in public/images/work, without the size suffix) or
 * `cover` (a drawing in components/ProjectCover.jsx).
 * `url` is optional: add the live address and the page links to it.
 * `study` is optional: add it, with an `id`, and the project gets a page at /work/<id>.
 */
export const projects = [
  {
    id: "fleetmind-ai",
    title: "FleetMind AI",
    image: {
      name: "fleetmind-copilot",
      alt: "FleetMind AI copilot recommending a driver for a load, with a ranked table of three drivers",
    },
    category: "Logistics platform",
    summary:
      "An operations platform for road freight. It ranks drivers for each load, scores breakdown risk and answers questions about the fleet in plain English.",
    scope: ["Dispatch", "Predictive maintenance", "Fuel analytics", "AI copilot"],
    service: "ai-automation",
    url: "https://fleetmind-ai.onrender.com/",
    study: {
      headline: "One place to run a freight fleet",
      problem: [
        "Freight teams plan loads, drivers, trucks, fuel and safety in separate tools. The person dispatching has to hold the whole picture in their head, usually against the clock.",
        "FleetMind AI puts those records in one system and adds decision support on top. It shows the best option, explains why, and leaves the final call to the dispatcher.",
      ],
      flowTitle: "How a load gets its driver",
      flow: [
        { label: "Load", text: "A shipment arrives with its lane, deadline and equipment" },
        { label: "Score", text: "Every available driver is evaluated against it" },
        { label: "Explain", text: "The ranking shows distance, hours, safety and record" },
        { label: "Assign", text: "The dispatcher confirms driver, tractor and trailer" },
        { label: "Track", text: "Position and late-delivery risk are followed to the door" },
      ],
      highlights: [
        {
          title: "Driver matching",
          text: "Ranks drivers on proximity, legal driving hours, safety, punctuality and cycle time.",
        },
        {
          title: "AI copilot",
          text: "Answers questions using fleet records and policy documents, including US driving-hours rules.",
        },
        {
          title: "Predictive maintenance",
          text: "Scores each truck’s breakdown risk and says what to do about it.",
        },
        {
          title: "Fuel analytics",
          text: "Finds the trucks that use more than they should and estimates the saving.",
        },
        {
          title: "Route planning",
          text: "Orders multi-stop trips with drive time, fuel cost and emissions.",
        },
        {
          title: "Roles and reports",
          text: "Separate access for dispatch, fleet and safety teams, with data exports.",
        },
      ],
      gallery: [
        {
          name: "fleetmind-dispatch",
          alt: "Dispatch panel for a Nashville to St. Louis load, showing the best-matched driver with a score of 95.8",
          caption: "Dispatch. Each recommendation shows its score and the reasons behind it.",
        },
        {
          name: "fleetmind-maintenance",
          alt: "Maintenance screen listing trucks by failure risk with recommended actions",
          caption: "Maintenance. Trucks are ranked by risk, with a recommended action for each.",
        },
        {
          name: "fleetmind-fuel",
          alt: "Fuel analytics screen with a bar chart of miles per gallon for each tractor",
          caption: "Fuel. Efficiency by truck, with the outliers explained.",
        },
      ],
      status:
        "FleetMind AI is a working demonstration that anyone can open. The drivers, customers and loads in it are sample data, and truck positions come from a simulator.",
    },
  },
  {
    id: "simcity-ai",
    title: "SimCity AI",
    image: {
      name: "simcity-plan",
      alt: "SimCity AI map of New York City zoning with a Queens neighbourhood selected for rezoning",
    },
    category: "Urban planning simulator",
    summary:
      "A planning simulator for governments and city teams. Draw a change on the map, run it forward several years, and compare the result with leaving things as they are.",
    scope: ["City modelling", "Zoning and transit scenarios", "Planning reports"],
    service: "web-development",
    url: "https://simcity-ai.onrender.com/",
    study: {
      headline: "Test a city plan before anyone breaks ground",
      problem: [
        "A rezoning or a new transit line shapes a city for decades, and it is expensive to undo. Its effects also reach well beyond the site: rents, commutes, traffic, local business and who can afford to stay.",
        "SimCity AI lets a planning team try the decision first. It models households, workers, businesses and landlords as individual agents responding to the change, then shows what moved and where.",
      ],
      flowTitle: "How a plan is tested",
      flow: [
        { label: "Data", text: "Public census, zoning, housing and transit records" },
        { label: "Draw", text: "Mark a rezoning, corridor or station on the map" },
        { label: "Simulate", text: "Run the city forward, year by year" },
        { label: "Compare", text: "Set the plan against an identical city without it" },
        { label: "Report", text: "Export results with their method and limits" },
      ],
      highlights: [
        {
          title: "Eight kinds of change",
          text: "Rezoning, housing, commercial development, transit corridors, stations and development limits.",
        },
        {
          title: "Neighbourhood detail",
          text: "The New York City model covers 262 zones, so local effects are not lost in an average.",
        },
        {
          title: "Fair comparisons",
          text: "Both versions start from the same conditions, so differences come from the plan.",
        },
        {
          title: "Trade-offs in view",
          text: "Housing gains appear beside displacement, rent, traffic and commute effects.",
        },
        {
          title: "Traceable data",
          text: "Every dataset is listed with its source, licence, coverage and gaps.",
        },
        {
          title: "Observed or simulated",
          text: "Real records and model output are labelled separately on every screen.",
        },
      ],
      gallery: [
        {
          name: "simcity-scenarios",
          alt: "Scenario comparison table showing baseline, intervention and difference for 22 city indicators",
          caption:
            "Comparison. In this test, rezoning one Queens neighbourhood added about 7,900 homes over five simulated years, and raised yearly displacement from 0.6% to 0.9%.",
        },
        {
          name: "simcity-overview",
          alt: "Overview dashboard with charts of rent, population, affordability and commute time",
          caption: "Overview. Simulated years continue from the observed history of the city.",
        },
      ],
      status:
        "SimCity AI is a proposal for governments and city planning teams, with a working demonstration built on public New York City data. Its results are modelled scenarios to inform a decision, not forecasts. Another city would need its own data and calibration.",
    },
  },
  {
    title: "Hadassah",
    cover: "gem",
    category: "Brand & e-commerce",
    summary: "A brand and e-commerce website for Hadassah, a jewellery brand.",
    scope: ["Brand presentation", "E-commerce website"],
    service: "web-development",
    url: null,
  },
  {
    title: "Talent Mobility Nexus",
    cover: "routes",
    category: "Web platform",
    summary:
      "A website that presents Talent Mobility Nexus and its services through a dedicated digital presence.",
    scope: ["Service presentation", "Business website"],
    service: "web-development",
    url: null,
  },
];

export const caseStudies = projects.filter((project) => project.study);
export const findCaseStudy = (id) => caseStudies.find((project) => project.id === id);

/** Portfolio websites, shown together at the end of the work page. */
export const portfolios = [
  {
    title: "Scholar Thubalami Nkomazana",
    image: {
      name: "portfolio-scholar",
      alt: "Homepage of Scholar Thubalami Nkomazana’s portfolio",
    },
    summary: "An AI engineer’s portfolio, with case studies, experience and credentials.",
    url: "https://scholartn.github.io/Scholar-Thubalami-Nkomazana/",
  },
  {
    title: "Takudzwa Muzovaka",
    image: {
      name: "portfolio-takudzwa",
      alt: "Homepage of Takudzwa Muzovaka’s portfolio",
      widths: [800, 1174],
    },
    summary: "A computer science and AI student’s portfolio, with projects, writing and skills.",
    url: "https://takudzwamuzovaka.vercel.app/",
  },
];
