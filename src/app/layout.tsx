import './globals.css'
export default function layout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header className="bg-blue-500 h-25 flex items-center ">
          <p className='text-white font-bold text-6xl ml-5 mr-1.5 mb-0'>To-Do</p>
          <p className='text-gray-200 font-bold text-1xl'>Small steps today,<br></br>big wins tomorrow</p> </header>
          {children}
          <footer className="bg-blue-400">
              <p className='text-white font-bold'> 2025 Dibesh Shrestha</p>
            </footer>           
      </body>
    </html>
  )
}