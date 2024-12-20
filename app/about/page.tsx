"use client"

import { Badge } from "@/components/ui/badge"

export default function About() {
    return (
        <main className="max-w-2xl lg:max-w-5xl mt-16 sm:mt-32 mx-auto">
            <div className="mx-5 sm:mx-0">
                <h1 className="text-xl font-bold tracking-tighter uppercase mb-8 border-b-2 border-primary w-fit pb-1">
                    Technology Stack
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {/* FRONTEND */}
                    <div className="space-y-4 border-l-2 border-gray-200 pl-4">
                        <h3 className="text-lg font-bold text-gray-700 uppercase">Frontend</h3>
                        <div className="flex flex-wrap gap-2">
                            {["JavaScript", "TypeScript", "React.js", "Next.js", "TailwindCSS", "ShadCN/UI", "HTML5", "CSS3"].map((skill) => (
                                <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 uppercase">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {/* BACKEND */}
                    <div className="space-y-4 border-l-2 border-gray-200 pl-4">
                        <h3 className="text-lg font-bold text-gray-700 uppercase">Backend</h3>
                        <div className="flex flex-wrap gap-2">
                            {["Node.js", "Express.js", "Python", "Prisma", "Drizzle", "Mongoose", "JWT (Auth)"].map((skill) => (
                                <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 uppercase">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {/* DATABASES & AI */}
                    <div className="space-y-4 border-l-2 border-gray-200 pl-4">
                        <h3 className="text-lg font-bold text-gray-700 uppercase">Databases & AI</h3>
                        <div className="flex flex-wrap gap-2">
                            {["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis", "VectorDB (Pinecone/ChromaDB)", "LangChain", "Vercel AI SDK"].map((skill) => (
                                <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 uppercase">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {/* INTEGRATIONS & TOOLS */}
                    <div className="space-y-4 border-l-2 border-gray-200 pl-4">
                        <h3 className="text-lg font-bold text-gray-700 uppercase">Integrations & Tools</h3>
                        <div className="flex flex-wrap gap-2">
                            {["Socket.io", "Postman", "Git", "GitHub Actions", "REST APIs"].map((skill) => (
                                <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 uppercase">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {/* SERVER & DEVOPS */}
                    <div className="space-y-4 border-l-2 border-gray-200 pl-4">
                        <h3 className="text-lg font-bold text-gray-700 uppercase">Server & DevOps</h3>
                        <div className="flex flex-wrap gap-2">
                            {["AWS (EC2, S3, Lambda)", "Docker", "Bash", "Cloudflare", "Vercel", "Netlify"].map((skill) => (
                                <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 uppercase">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
