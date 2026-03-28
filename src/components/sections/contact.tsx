

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";

const ContactSection = () => {
  return (
    <section id="contact" className="relative min-h-screen max-w-7xl mx-auto flex items-start px-4 md:px-8 mt-48">
      <div className="grid grid-cols-1 md:grid-cols-5 z-[9999] w-full">
        <Card className="bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl pointer-events-auto mt-64 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-4xl">Contact Form</CardTitle>
            <CardDescription>
              Please contact me directly at{" "}
              <a
                target="_blank"
                href={`mailto:${config.email}`}
                className="text-gray-200 cursor-can-hover rounded-lg font-bold"
              >
                {config.email}
              </a>{" "}
              or drop your info here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
export default ContactSection;
