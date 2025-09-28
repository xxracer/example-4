import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';

const achievements = [
  '1st Degree Black Belt',
  'State Certified Physical Education/Health/Science Teacher',
  'Sports Performance Specialist',
  'Founder of Reign Jiu Jitsu',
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
                            alt="Professor Moon Kim"
                            fill
                            className="object-cover rounded-t-lg"
                            data-ai-hint="martial arts instructor"
                        />
                    </div>
                  )}
                  <div className="p-6">
                    <h2 className="font-headline text-3xl font-bold">Professor Moon Kim</h2>
                    <p className="mt-1 text-primary font-semibold">Head Instructor & Founder</p>
                    <Badge className="mt-4">1st Degree Black Belt</Badge>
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
                  Professor Moon is a Christian and a firm believer in the value of hard work over entitlement. He rejects the modern “everyone gets a trophy” mindset, instead instilling in his students the belief that success must be earned. His philosophy is simple but powerful: consistent effort and resilience are the true keys to growth—both on the mat and in life.
                </p>
                <p>
                  A skilled Jiu Jitsu practitioner and former competitor, Professor Kim has used his deep understanding of both the sport and pedagogy to build a championship-winning team. By applying proven teaching methods to Jiu Jitsu instruction, he has created an environment where young athletes not only learn technique but develop character, confidence, and discipline. His team’s success in competition is a direct reflection of his high standards, his belief in accountability, and his ability to inspire kids to reach their full potential.
                </p>
                <p>
                  Professor Moon, has been training Jiu Jitsu since 2008 and was one of Professor Pablo's first students. He began training Jiu Jitsu when he discovered how a smaller individual could easily dominate a larger opponent with the proper use of leverage and technique.
                </p>
                 <p>
                  Professor Moon Kim brings over 16 years of experience teaching middle and high school students, combined with an extensive background in coaching youth sports. A dedicated educator and mentor, he is known for blending structure, discipline, and encouragement to bring out the best in his students and athletes... Professor Moon is the founder of Reign Jiu Jitsu and also a sports performance specialist with the SpeedofSport. Combining his experience in education, coaching youth sports, personal training and Jiu Jitsu. His mission is to serve the community by transforming lives through Jiu Jitsu.
                </p>
              </div>

              <div className="mt-12">
                <h3 className="font-headline text-2xl font-bold tracking-tight">
                  Qualifications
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
