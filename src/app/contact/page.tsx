import { CtaSection } from "@/components/cta-section";
import { PageHeaderSection } from "@/components/page-header-section";
import { ContactForm } from "@/components/contact-form";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
    return (
        <>
            <PageHeaderSection
                title="Get In Touch"
                subtitle="Have a project in mind, a question, or just want to say hi? I'd love to hear from you."
            />

            <section className="pb-16 md:pb-24">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-2xl font-bold mb-6">Send Me a Message</h2>
                            <ContactForm />
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                                <Card>
                                    <CardContent className="pt-6 space-y-4">
                                        <p className="text-muted-foreground">
                                            Email me directly or connect with me on social media.
                                        </p>
                                        <div className="space-y-2">
                                            <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                                                <strong>Email:</strong> {CONTACT_INFO.email}
                                            </a>
                                            <p className="flex items-center gap-2">
                                                 <strong>Phone:</strong> {CONTACT_INFO.phone}
                                            </p>
                                            <p className="flex items-center gap-2">
                                                 <strong>Location:</strong> {CONTACT_INFO.location}
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                             <div>
                                <h2 className="text-2xl font-bold mb-6">Follow Me</h2>
                                <Card>
                                    <CardContent className="pt-6">
                                        <div className="flex space-x-4">
                                            {SOCIAL_LINKS.map((social) => (
                                                <Button key={social.name} variant="outline" size="lg" asChild className="flex-1 justify-start gap-3">
                                                <a href={social.url} target="_blank" rel="noopener noreferrer">
                                                    <social.icon className="h-5 w-5" />
                                                    <span>{social.name}</span>
                                                </a>
                                                </Button>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
