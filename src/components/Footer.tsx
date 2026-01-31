import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"

export const Footer = () => {
    return (
        <footer className="py-8 border-t border-border bg-background">
            <div className="container px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Vaibhav Patil. All rights reserved.
                </p>

                <div className="flex items-center gap-6">
                    <Link href="https://github.com/Vaibhav2024" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">
                        <Github className="w-5 h-5" />
                        <span className="sr-only">GitHub</span>
                    </Link>
                    <Link href="https://linkedin.com/in/vaibhavpatil36" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">
                        <Linkedin className="w-5 h-5" />
                        <span className="sr-only">LinkedIn</span>
                    </Link>
                    <Link href="mailto:vaibhavpatil090604@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors">
                        <Mail className="w-5 h-5" />
                        <span className="sr-only">Email</span>
                    </Link>
                </div>
            </div>
        </footer>
    )
}
