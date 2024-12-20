"use client"
import { Github, Linkedin, Mail, Twitter, Youtube } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
  return (
    <>

      <main className="max-w-2xl lg:max-w-5xl mt-16 sm:mt-32 mx-auto">
        <div className=" mx-5 sm:mx-0 flex flex-col space-y-5 max-w-xl">
          <img src="/umesh-profile.jpg" alt="Umesh" className="w-16 h-16 rounded-full" />
          <h1 className="text-5xl font-bold tracking-tighter">Programmer. Ambitious. <br />Curious.</h1>
          <p className="mt-6 font-bold text-base text-zinc-600">
            Hey, I'm Umesh, a Fullstack Developer crafting elegant, efficient, and user-friendly web applications. I enjoy architecting clean backends, integrating third-party APIs, and optimizing user experiences end-to-end. Constantly experimenting with new tools and AI-driven workflows to ship faster and smarter.
          </p>

          <div className="flex gap-4 mt-6">
            <Link href="https://github.com/UmeshpJadhav" target="_blank" rel="noreferrer">
              <Button className="rounded-full" variant="outline" size="icon">
                <Github className="h-4 w-4" />
                <span className="sr-only">GitHub</span>
              </Button>
            </Link>
            <Link href="https://www.linkedin.com/in/jadhavumesh" target="_blank" rel="noreferrer">
              <Button className="rounded-full" variant="outline" size="icon">
                <Linkedin className="h-4 w-4" />
                <span className="sr-only">LinkedIn</span>
              </Button>
            </Link>
            <Link href="https://x.com/umesh_jadhav__" target="_blank" rel="noreferrer">
              <Button className="rounded-full" variant="outline" size="icon">
                <Twitter className="h-4 w-4" />
                <span className="sr-only">X (Twitter)</span>
              </Button>
            </Link>


          </div>
          {/* <div className="mt-6 flex flex-col gap-2 min-[400px]:flex-row">
            <Link href="#contact">
              <Button>Get in touch</Button>
            </Link>
            <Link href="#projects">
              <Button variant="outline">View my work</Button>
            </Link>
          </div> */}
        </div>

        <section className="mt-16 sm:mt-32 mx-5 sm:mx-0 max-w-xl">
          <div className="flex flex-col gap-4 text-left">
            <h2 className="text-2xl font-bold tracking-tighter">Personal Achievements</h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              I thrive on innovation and competition. Participating in hackathons allows me to push my limits and build impactful solutions.
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-8">
              <Card className="h-fit">
                <CardContent className="flex flex-col items-center justify-center p-6">
                  <div className="w-full relative aspect-square mb-4 rounded-xl overflow-hidden">
                    <img
                      src="/hackathon-winner.jpg"
                      alt="Hackathon Winner"
                      className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-lg font-normal mb-2 text-center">Hackathon Winner</h3>
                  <p className="text-muted-foreground text-sm text-center">
                    Secured 2nd Prize in VCET Hackathon 2025.
                  </p>
                </CardContent>
              </Card>
              <Card className="h-fit">
                <CardContent className="flex flex-col items-center justify-center p-6">
                  <div className="w-full relative aspect-square mb-4 rounded-xl overflow-hidden">
                    <img
                      src="/hackathon-ceremony.jpg"
                      alt="Award Ceremony"
                      className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-lg font-normal mb-2 text-center">Award Ceremony</h3>
                  <p className="text-muted-foreground text-sm text-center">
                    Recognized for innovation and technical excellence.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        <section id="contact" className="py-16 md:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
            <h2 className="text-2xl font-light leading-[1.1] sm:text-2xl md:text-4xl">Get in Touch</h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-sm sm:leading-6 mb-8">
              Interested in working together? Feel free to reach out!
            </p>
            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Link href="mailto:umesh2005jadhav@gmail.com">
                <Button>
                  <Mail className="mr-2 h-4 w-4" />
                  Email Me
                </Button>
              </Link>
              <Link href="https://www.linkedin.com/in/jadhavumesh" target="_blank" rel="noreferrer">
                <Button variant="outline">
                  <Linkedin className="mr-2 h-4 w-4" />
                  LinkedIn
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

    </>
  )
}
