import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const items = [
    {
        title: 'Best and affordable Pricing',
        content: `Our Rajasthan tour packages are carefully designed to offer the best value for money without compromising on quality. We work directly with local providers to eliminate middlemen costs and pass the savings to you.`
    },
    {
        title: 'Completely managed tour packages',
        content: 'From the moment you arrive until your departure, every detail is taken care of. We handle accommodations, transportation, sightseeing, and meals so you can focus on enjoying your vacation.'
    },
    {
        title: 'Trouble free online booking',
        content: 'Our easy-to-use booking system lets you secure your Rajasthan tour in just a few clicks. Instant confirmation, secure payment options, and 24/7 support ensure a hassle-free booking experience.'
    },
    {
        title: 'Multi language speaking drivers',
        content: 'Our professional drivers are fluent in multiple languages including English, Spanish, French, and German. They serve as both chauffeurs and local guides, enhancing your travel experience.'
    },
    {
        title: 'Best service guaranteed',
        content: 'We stand behind our services with a satisfaction guarantee. If any aspect of your tour doesn\'t meet expectations, we\'ll make it right or provide appropriate compensation.'
    }
];

const AccordionSection = () => {
    return (
        <div className='container py-10'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                <div className='order-1 md:order-2'>
                    <h4 className='text-xl font-bold text-[#FFA801] mb-2'>
                        EXPLORE RAJASTHAN TOURS
                    </h4>
                    <h2 className='text-2xl md:text-4xl font-bold mb-4'>
                        Trusted & Expert Tour Manager
                    </h2>
                    <p className='text-lg text-gray-500 mb-6'>
                        Budget Rajasthan tour packages from an experienced tour operator for beautiful hassle-free holidays.
                    </p>
                    <div className='mb-6'>
                        <Accordion type='single' collapsible className='w-full'>
                            {items.map((item, index) => (
                                <AccordionItem key={index} value={`item-${index + 1}`} className='border-b border-gray-200'>
                                    <AccordionTrigger className='text-left hover:no-underline [&[data-state=open]>svg]:rotate-180'>
                                        <span className='font-medium text-lg flex-1 text-left'>{item.title}</span>
                                    </AccordionTrigger>
                                    <AccordionContent className='text-gray-600 pt-2'>
                                        {item.content}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                    <button className='bg-[#FFA801] hover:bg-[#e69900] text-white px-6 py-3 font-medium rounded-md transition-colors'>
                        Chat on Whatsapp
                    </button>
                </div>
                <div className='order-2 md:order-1 mb-16 md:mb-0'>
                    <img 
                        src="/Acadian.png" 
                        alt="Rajasthan Tour" 
                        className='w-full h-auto rounded-lg shadow-md'
                    />
                </div>
                
                
            </div>
        </div>
    );
};

export default AccordionSection;