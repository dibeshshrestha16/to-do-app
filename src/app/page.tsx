import Link from "next/link"
export default function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-blue-100">
      <h1 className="font-bold text-8xl text-blue-400">Welcome :)</h1>
      <h3 className="text-blue-300 mt-3 mb-5 text-2xl">
        Keep it simple, stay focused, and get things done
      </h3>

<button>
  <Link href="/homepage"
   className="border border-blue-700 text-white font-bold px-4 py-1.5 rounded-4xl bg-blue-400 hover:border-blue-200 hover:bg-blue-200 hover:text-blue-600 hover:text-xl active:text-white active:bg-purple-400">
    Lets get started</Link>
</button>
    </div>
  );
}
