import Counter from "./client";


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-purple-900">
      <main className="min-h-screen w-full max-w-3xl flex-col py-32 px-16 bg-white dark:bg-purple-900 sm:items-start flex items-center justify-center">
        <h1 className="text-center text-3xl w-full">Zyabaa</h1>
        <Counter />
      </main>
    </div>
  );
}
