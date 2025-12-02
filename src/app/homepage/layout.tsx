import Link from"next/link"
import '../globals.css'
export default function homepagelayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
        <>
        <header className="bg-blue-500">
          <Link href="/"
           className='bg-blue-500 text-white hover:text-blue-800 active:text-purple-300 font-bold text-1xl ml-2.5'> Back </Link>
          </header>
          {children}
          <footer> 
            </footer></>           
  )
}