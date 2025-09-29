import { AugmentForm } from "@/components/augment-form";
import { PageHeaderSection } from "@/components/page-header-section";
import { Bot, ImageIcon, Sparkles } from "lucide-react";

export default function AugmentPage() {
    return (
        <>
            <PageHeaderSection
                title="AI Profile Image Augmentation"
                subtitle="Have some fun with GenAI. Upload your profile picture and describe a new background and frame to create a unique, augmented version of your image."
            />
            
            <section className="pb-16 md:pb-24">
                <div className="container">
                    <div className="max-w-xl mx-auto text-center mb-12">
                        <h2 className="text-3xl font-bold tracking-tighter mb-4">How it Works</h2>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-muted-foreground">
                            <div className="flex items-center gap-2"><ImageIcon className="w-5 h-5 text-primary"/>1. Upload Image</div>
                            <div className="text-primary">{'>'}</div>
                            <div className="flex items-center gap-2"><Bot className="w-5 h-5 text-primary"/>2. Describe Scene</div>
                             <div className="text-primary">{'>'}</div>
                            <div className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary"/>3. Generate!</div>
                        </div>
                    </div>
                    <AugmentForm />
                </div>
            </section>
        </>
    );
}
