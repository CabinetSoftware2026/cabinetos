export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-4xl font-bold">CabinetOS</h1>
      <p className="max-w-xl text-lg text-gray-600">
        Design your cupboard in minutes and get a usable cutting list.
      </p>
      <a
        href="/design"
        className="mt-4 rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800"
      >
        Open the design tool (preview)
      </a>
    </main>
  );
}
