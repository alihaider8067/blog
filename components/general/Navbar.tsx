import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button  } from "@/components/ui/button";    

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between gap-4 py-5">
        <div className="flex items-center gap-6">
         <Link href="/" >
          <h1 className="text-3xl font-semibold ml-22">
            Thought <span className="text-blue-500">Loom</span>
          </h1>
         </Link>
          <div className="hidden sm:flex items-center gap-6 mt-1">
          <Link className="text-1xl font-medium hover:text-blue-500 transition-colors" href="/dashboard">
            Home
          </Link>
          <Link className="text-1xl font-medium hover:text-blue-500 transition-colors" href="/dashboard">
            Dashboard
          </Link>
        </div> 
        
        </div>
        <div className="flex items-center gap-4 mr-90 mt-1">
          <Button>Login</Button>
          <Button variant="secondary">Sign Up</Button>
        </div>
    </nav>
  );
}