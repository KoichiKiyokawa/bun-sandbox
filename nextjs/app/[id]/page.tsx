export default async function ShowPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const todo = await fetch(
    `https://jsonplaceholder.typicode.com/todos/${id}`
  ).then((r) => r.json());
  return <pre>{JSON.stringify(todo, null, 2)}</pre>;
}
