export default function Arrow({back = false}: {back?: boolean}) {
  return <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
    <path transform={back ? "rotate(180 12 12)" : undefined} d="M3 12h18m-7-7 7 7-7 7"/>
  </svg>;
}
