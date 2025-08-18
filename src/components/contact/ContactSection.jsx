"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import Location from "./Location";

// Enhanced validation schema
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().regex(/^\+?\d{0,13}$/, "Invalid phone number").optional(),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

export default function ContactSection() {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (values) => {
    console.log("Form submitted:", values);
    // Add your form submission logic here
  };

  const contactItems = [
    { icon: <FaMapMarkerAlt className="text-orange-500" />, text: "D-253-A Devi Marg, Bani Park, Jaipur, Rajasthan 302016" },
    { icon: <FaPhoneAlt className="text-orange-500" />, text: "+91 77279 35309" },
    { icon: <FaPhoneAlt className="text-orange-500" />, text: "0141 4055839" },
    { icon: <FaWhatsapp className="text-orange-500" />, text: "+91 77279 35309" },
    { icon: <FaEnvelope className="text-orange-500" />, text: "explorerajasthantoursindia@gmail.com" },
    { icon: <FaEnvelope className="text-orange-500" />, text: "info@explorerajasthantoursindia.com" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div>
        <Location/>
      </div>
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Connect With <span className="text-orange-500">Us</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions about your Rajasthan adventure? Reach out and we'll help you plan the perfect journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left side - contact info */}
          <div className=" p-8 ">
            <h3 className="text-2xl font-bold mb-8 text-gray-800 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-16 after:h-1 after:bg-orange-500">
              Our Contact Details
            </h3>

            <div className="space-y-6">
              {contactItems.map((item, index) => (
                <div key={index} className="flex items-start gap-4 group hover:translate-x-1 transition-transform">
                  <div className="p-2 bg-orange-50 rounded-full group-hover:bg-orange-100 transition-colors">
                    {item.icon}
                  </div>
                  <p className="text-gray-700 mt-1.5 group-hover:text-gray-900 transition-colors">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>



          </div>

          {/* Right side - form */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 transition-all hover:shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-orange-500 rounded-full text-white">
                <FaPaperPlane className="text-lg" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Send Us a Message</h3>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700">Your name*</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="John Doe"
                            {...field}
                            className="py-5 px-4 border-gray-300 focus:border-orange-500 focus:ring-orange-500 rounded-xl"
                          />
                        </FormControl>
                        <FormMessage className="text-red-500 text-sm" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700">Phone number</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="+91 ..."
                            {...field}
                            className="py-5 px-4 border-gray-300 focus:border-orange-500 focus:ring-orange-500 rounded-xl"
                          />
                        </FormControl>
                        <FormMessage className="text-red-500 text-sm" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Your email*</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="you@example.com"
                          {...field}
                          className="py-5 px-4 border-gray-300 focus:border-orange-500 focus:ring-orange-500 rounded-xl"
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Your message*</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={5}
                          placeholder="Tell us about your travel plans..."
                          {...field}
                          className="py-5 px-4 border-gray-300 focus:border-orange-500 focus:ring-orange-500 rounded-xl"
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 rounded-xl text-lg font-semibold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform"
                >
                  Send Message <FaPaperPlane className="ml-2" />
                </Button>
              </form>
            </Form>

            <div className="mt-8 text-center text-gray-500 text-sm">
              <p>We typically respond within 24 hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}