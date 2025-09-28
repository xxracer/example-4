import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';

const achievements = [
  '4x IBJJF World Champion (Black Belt)',
  '3x ADCC World Championship Invitee',
  'Pan American Champion',
  'Brazilian National Champion',
  '4th Degree Black Belt under Gracie Family',
];

export default function InstructorPage() {
  const instructorImage = placeholderImages.find(p => p.id === 'instructor-pablo');
  const teachingImage = placeholderImages.find(p => p.id === 'instructor-teaching');

  return (
    <div>
      <section className="relative h-[40vh] min-h-[350px] w-full bg-card">
        {teachingImage && (
             <Image
                src={teachingImage.imageUrl}
                alt={teachingImage.description}
                fill
                className="object-cover"
                data-ai-hint={teachingImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="container relative mx-auto flex h-full items-end px-4 pb-16">
          <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            The Instructor
          </h1>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-0">
                  {instructorImage && (
                    <div className="relative h-96 w-full">
                        <Image
                            src={instructorImage.imageUrl}
                            alt={instructorImage.description}
                            fill
                            className="object-cover rounded-t-lg"
                            data-ai-hint={instructorImage.imageHint}
                        />
                    </div>
                  )}
                  <div className="p-6">
                    <h2 className="font-headline text-3xl font-bold">Pablo Silva</h2>
                    <p className="mt-1 text-primary font-semibold">Head Instructor & Founder</p>
                    <Badge className="mt-4">4th Degree Black Belt</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                A Legacy of Excellence
              </h2>
              <div className="mt-6 space-y-6 text-lg text-muted-foreground">
                <p>
                  Pablo Silva is not just a teacher; he is a product of Jiu-Jitsu's most esteemed lineage. Awarded his black belt by the legendary Gracie family, Pablo has dedicated his life to mastering and evolving the art. His journey has taken him to the pinnacle of the sport, competing and winning on the world's biggest stages.
                </p>
                <p>
                  His philosophy extends beyond competition. Pablo believes BJJ is a tool for personal growth, instilling discipline, resilience, and a problem-solving mindset that benefits students in all aspects of life. At Reign BJJ, he has cultivated an environment that is both demanding and supportive, pushing students to their limits while fostering a strong sense of community.
                </p>
              </div>

              <div className="mt-12">
                <h3 className="font-headline text-2xl font-bold tracking-tight">
                  Notable Achievements
                </h3>
                <ul className="mt-6 space-y-4">
                  {achievements.map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span className="text-lg text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Card className="mt-12 bg-background">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">
                    Why Proper Guard Passing is Key to BJJ Dominance
                  </CardTitle>
                   <p className="text-sm text-muted-foreground pt-2">
                    An insight from Head Instructor Pablo Silva.
                  </p>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                    <p>In Brazilian Jiu-Jitsu, the guard is your fortress. But to win the battle, you must know how to systematically and efficiently dismantle your opponent's fortress. This is the art of guard passing. As a multiple-time BJJ World Champion, I can tell you that the difference between a good grappler and a great one often lies in their ability to pass the guard.</p>
                    <p>Passing the guard isn't about brute force; it's about pressure, timing, and technique. It requires understanding leverage to nullify your opponent's attacks while advancing your own position. Whether you prefer a pressure-based pass like the over-under or a dynamic pass like the toreando, the principles remain the same: control the hips, manage the distance, and stay one step ahead.</p>
                    <p>At Reign BJJ, we dedicate a significant portion of our curriculum to the nuances of guard passing. We break down techniques that have been proven effective at the highest levels of competition, ensuring our students can confidently approach and conquer any guard they face. To truly elevate your game and start dominating on the mat, mastering the guard pass is non-negotiable.</p>
                    <p>Ready to learn the secrets from a world champion? Book your free trial class and let's get to work.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
