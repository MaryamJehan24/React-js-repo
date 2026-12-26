# SkillSpring — React Project

A workshop discovery website created as a fresh project using the concepts in the supplied React study guide and the NOVA sample project as inspiration.

## Concepts used
- React functional components and JSX
- React Router (`Home`, `About`, `Contact`)
- Reusable components and props (`WorkshopCard`, `WorkshopDetails`)
- `useState` for search, category selection, modal selection and contact form feedback
- `useMemo` to filter workshop data efficiently
- Tailwind CSS for styling

## Run locally
```bash
npm install
npm start
```
Open http://localhost:3000.

## Project structure
```text
src/
  components/
    Footer.js
    Navbar.js
    WorkshopCard.js
    WorkshopDetails.js
  pages/
    Home.js
    About.js
    Contact.js
  App.js
  index.css
  index.js
```

The contact form is a front-end demonstration; it does not send data to a server.
