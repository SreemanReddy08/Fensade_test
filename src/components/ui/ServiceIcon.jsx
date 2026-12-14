/** Minimal line icons for the services (stroke uses currentColor). */
const paths = {
  architecture: <><path d="M4 28h24M7 28V12l9-6 9 6v16" /><path d="M13 28v-8h6v8" /></>,
  residential: <><path d="M4 16 16 6l12 10" /><path d="M7 14v14h18V14" /><path d="M14 28v-6h4v6" /></>,
  villa: <><path d="M3 28h26M5 28V17h14v11M19 22h8v6" /><path d="M3 17h18M12 11h14v6" /></>,
  interior: <><path d="M5 22h22v4H5zM8 22v-6h16v6M8 26v2M24 26v2" /><path d="M16 4v6M13 10h6" /></>,
  visualization: <><path d="M16 4 28 10v12L16 28 4 22V10z" /><path d="M4 10l12 6 12-6M16 16v12" /></>,
  renovation: <><path d="M6 26 20 12M18 8l6 6M20 6l6 6-2 2-6-6z" /><path d="M6 26l-2 2" /></>,
  planning: <><rect x="5" y="5" width="22" height="22" /><path d="M5 15h10V5M15 21h12M20 15v6" /></>,
  landscape: <><path d="M3 28h26" /><path d="M10 28V18M10 18a5 5 0 1 1 0-10 5 5 0 1 1 0 10z" /><path d="M20 28c0-6 3-10 7-12-1 5-3 9-7 12z" /></>,
}

export default function ServiceIcon({ name, className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] ?? paths.architecture}
    </svg>
  )
}
