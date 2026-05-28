import type { GetServerSideProps } from 'next';

// Pages Router data fetching + file-based route at /search.
export const getServerSideProps: GetServerSideProps = async () => {
  return { props: { results: [] as string[] } };
};

export default function Search(props: { results: string[] }) {
  return (
    <ul>
      {props.results.map((r) => (
        <li key={r}>{r}</li>
      ))}
    </ul>
  );
}
