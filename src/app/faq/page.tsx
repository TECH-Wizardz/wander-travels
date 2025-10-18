'use client';

import { Search } from 'lucide-react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const FaqPage = () => {
    return (
        <div className="min-h-screen bg-white py-16 px-4">
            <div className="max-w-6xl mx-auto">
                {/* FAQ Card */}
                <div className="bg-[#F5F8FA] rounded-[20px] shadow-lg p-8 md:p-12">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        {/* Left Content */}
                        <div className="space-y-6">
                            {/* Main Heading */}
                            <h1 className="text-3xl md:text-4xl font-bold text-[#212121]">
                                Frequently Asked Questions
                            </h1>
                            
                            {/* Introductory Paragraph */}
                            <p className="text-[#616161] text-base leading-relaxed">
                                Welcome to Olanka Travels! We're excited to have you with us. For any questions you may have, 
                                please explore our FAQ page where you'll find helpful answers and information.
                            </p>
                            
                            {/* Subheading */}
                            <h2 className="text-xl font-bold text-[#212121]">
                                How Can We Help?
                            </h2>
                            
                            {/* Search Bar */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Ask a question"
                                    className="w-full px-4 py-3 pr-12 bg-white border border-[#E0E0E0] rounded-full text-[#212121] placeholder-[#9E9E9E] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#616161] w-5 h-5" />
                            </div>
                        </div>
                        
                        {/* Right Side - Empty space where person image would be */}
                        <div className="hidden md:block">
                            {/* This space is intentionally left empty as requested */}
                        </div>
                    </div>
                </div>

                {/* FAQ Accordion Section */}
                <div className="mt-16 max-w-4xl mx-auto">
                    <Accordion type="single" collapsible className="space-y-4">
                        <AccordionItem 
                            value="item-1" 
                            className="bg-white border border-gray-200 rounded-lg px-6 py-4 shadow-sm"
                        >
                            <AccordionTrigger className="text-[#212121] font-semibold text-left hover:no-underline">
                                Where is Olanka Travels located?
                            </AccordionTrigger>
                            <AccordionContent className="text-[#616161] pt-2">
                                Olanka Travels is located in Sri Lanka, at 87 Dutugemunu St, Dehiwala-Mount Lavinia.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem 
                            value="item-2" 
                            className="bg-white border border-gray-200 rounded-lg px-6 py-4 shadow-sm"
                        >
                            <AccordionTrigger className="text-[#212121] font-semibold text-left hover:no-underline">
                                What are the countries to which I can Fly with Olanka travels?
                            </AccordionTrigger>
                            <AccordionContent className="text-[#616161] pt-2">
                                Olanka Travels offers flights and tour packages to multiple destinations including Sri Lanka, Maldives, Dubai, Singapore, Vietnam, Cambodia, Indonesia, and many more exciting destinations across Asia and beyond.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem 
                            value="item-3" 
                            className="bg-white border border-gray-200 rounded-lg px-6 py-4 shadow-sm"
                        >
                            <AccordionTrigger className="text-[#212121] font-semibold text-left hover:no-underline">
                                How do I book a tour with Olanka?
                            </AccordionTrigger>
                            <AccordionContent className="text-[#616161] pt-2">
                                Booking a tour with Olanka Travels is easy! You can contact us through our website, call our customer service team, or visit our office. We'll help you plan the perfect trip tailored to your preferences and budget.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem 
                            value="item-4" 
                            className="bg-white border border-gray-200 rounded-lg px-6 py-4 shadow-sm"
                        >
                            <AccordionTrigger className="text-[#212121] font-semibold text-left hover:no-underline">
                                What types of tours does Olanka Travels offer?
                            </AccordionTrigger>
                            <AccordionContent className="text-[#616161] pt-2">
                                We offer a wide variety of tours including cultural tours, adventure tours, beach holidays, luxury getaways, family packages, honeymoon packages, and customized private tours to suit every traveler's needs.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem 
                            value="item-5" 
                            className="bg-white border border-gray-200 rounded-lg px-6 py-4 shadow-sm"
                        >
                            <AccordionTrigger className="text-[#212121] font-semibold text-left hover:no-underline">
                                Do you provide visa assistance?
                            </AccordionTrigger>
                            <AccordionContent className="text-[#616161] pt-2">
                                Yes, we provide comprehensive visa assistance for all our destinations. Our team will guide you through the visa application process and help you with all necessary documentation.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem 
                            value="item-6" 
                            className="bg-white border border-gray-200 rounded-lg px-6 py-4 shadow-sm"
                        >
                            <AccordionTrigger className="text-[#212121] font-semibold text-left hover:no-underline">
                                What is included in your tour packages?
                            </AccordionTrigger>
                            <AccordionContent className="text-[#616161] pt-2">
                                Our tour packages typically include accommodation, transportation, guided tours, some meals, and airport transfers. Specific inclusions vary by package, and we'll provide detailed information when you book.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>

                {/* Destination Based FAQ Section */}
                <div className="mt-16 max-w-4xl mx-auto">
                    <div className="bg-[#F5F8FA] rounded-[20px] p-8 shadow-lg">
                        {/* Title */}
                        <h2 className="text-2xl md:text-3xl font-bold text-[#212121] mb-8 text-center">
                            <span className="font-semibold">Destination Based</span> <span className="font-bold">FAQ</span>
                        </h2>
                        
                        {/* Destination Buttons Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {/* Row 1 */}
                            <button className="bg-white rounded-lg px-4 py-3 text-[#212121] font-medium hover:bg-gray-50 transition-colors duration-200 shadow-sm border border-gray-100">
                                Sri Lanka
                            </button>
                            <button className="bg-white rounded-lg px-4 py-3 text-[#212121] font-medium hover:bg-gray-50 transition-colors duration-200 shadow-sm border border-gray-100">
                                Vietnam
                            </button>
                            <button className="bg-white rounded-lg px-4 py-3 text-[#212121] font-medium hover:bg-gray-50 transition-colors duration-200 shadow-sm border border-gray-100">
                                Cambodia
                            </button>
                            <button className="bg-white rounded-lg px-4 py-3 text-[#212121] font-medium hover:bg-gray-50 transition-colors duration-200 shadow-sm border border-gray-100">
                                Dubai
                            </button>
                            
                            {/* Row 2 */}
                            <button className="bg-white rounded-lg px-4 py-3 text-[#212121] font-medium hover:bg-gray-50 transition-colors duration-200 shadow-sm border border-gray-100">
                                Indonesia
                            </button>
                            <button className="bg-white rounded-lg px-4 py-3 text-[#212121] font-medium hover:bg-gray-50 transition-colors duration-200 shadow-sm border border-gray-100">
                                Maldives
                            </button>
                            <button className="bg-white rounded-lg px-4 py-3 text-[#212121] font-medium hover:bg-gray-50 transition-colors duration-200 shadow-sm border border-gray-100">
                                Singapore
                            </button>
                            <button className="bg-white rounded-lg px-4 py-3 text-[#212121] font-medium hover:bg-gray-50 transition-colors duration-200 shadow-sm border border-gray-100">
                                More...
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FaqPage;