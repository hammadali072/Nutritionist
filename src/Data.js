import mailIcon from './assets/email-icon.svg';
import phoneIcon from './assets/phone-icon.svg';
import mapIcon from './assets/map-icon.svg';

import featureIcon1 from './assets/feature-icon1.svg';
import featureIcon2 from './assets/feature-icon2.svg';
import featureIcon3 from './assets/feature-icon3.svg';
import featureIcon4 from './assets/feature-icon4.svg';
import featureIcon5 from './assets/feature-icon5.svg';
import featureIcon6 from './assets/feature-icon6.svg';
import facebookIcon from './assets/facebook-icon.svg';
import twitterIcon from './assets/twitter-icon.svg';
import linkedInIcon from './assets/linkedIn-icon.svg';
import blogImage1 from './assets/blog-img1.webp';
import blogImage2 from './assets/blog-img2.webp';
import blogImage3 from './assets/blog-img3.webp';
import blogImage4 from './assets/blog-img4.webp';
import blogImage5 from './assets/blog-img5.webp';
import blogImage6 from './assets/blog-img6.webp';
import blogImage7 from './assets/blog-img7.webp';
import blogImage8 from './assets/blog-img8.webp';
import blogImage9 from './assets/blog-img9.webp';
import blogImage10 from './assets/blog-img10.webp';
import blogImage11 from './assets/blog-img11.webp';
import blogImage12 from './assets/blog-img12.webp';
import blogImage13 from './assets/blog-img13.webp';
import blogImage14 from './assets/blog-img14.webp';
import blogImage15 from './assets/blog-img15.webp';
import blogImage16 from './assets/blog-img16.webp';
import avatar1 from './assets/author1.webp';
import avatar2 from './assets/author4.webp';
import avatar3 from './assets/author5.webp';
import avatar4 from './assets/author6.webp';

import testimonialImage1 from './assets/testimonial-img1.webp';
import testimonialImage2 from './assets/testimonial-img2.webp';
import testimonialImage3 from './assets/testimonial-img3.webp';

import ourStoryImage1 from './assets/our-story-img1.webp';
import ourStoryImage2 from './assets/our-story-img2.webp';
import ourStoryImage3 from './assets/our-story-img3.webp';
import ourStoryImage4 from './assets/our-story-img4.webp';
import ourStoryImage5 from './assets/our-story-img5.webp';
import ourStoryImage6 from './assets/our-story-img6.webp';
import ourStoryImage7 from './assets/our-story-img7.webp';
import ourStoryImage8 from './assets/our-story-img8.webp';
import ourStoryImage9 from './assets/our-story-img9.webp';
import ourStoryImage10 from './assets/our-story-img10.webp';

import teamImage1 from './assets/team-img1.webp';
import teamImage2 from './assets/team-img2.webp';
import teamImage3 from './assets/team-img3.webp';
import teamImage4 from './assets/team-img4.webp';

export const MenuData = [
    { to: '/', text: 'Home' },
    { to: '/about', text: 'About' },
    { to: '/team', text: 'Team' },
    { to: '/process', text: 'Process' },
    { to: '/pricing', text: 'Pricing' },
    { to: '/blog', text: 'Blog' },
    { to: '/contact', text: 'Contact Us' },
];

export const ContactData = [
    { to: 'mailto:hammadali.cse123@gmail.com', text: 'hammadali.cse123@gmail.com', icon: mailIcon },
    { to: 'tel:+923174030299', text: '+92 317 4030 299', icon: phoneIcon },
    { to: '/', text: 'Somewhere in the World', icon: mapIcon },
];

export const SocialData = [
    { icon: facebookIcon, to: '/' },
    { icon: twitterIcon, to: '/' },
    { icon: linkedInIcon, to: '/' },
]

export const FeatureData = [
    {
        image: featureIcon1,
        heading: "Personalized Nutrition Plans",
        description: "Receive a tailored nutrition plan designed specifically for your body and goals. Our certified nutritionists will consider your unique needs, dietary preferences, and health conditions to create a plan that suits you best.",
    },
    {
        image: featureIcon2,
        heading: "Guidance from Certified Nutritionists",
        description: "Our team of experienced and certified nutritionists will provide professional guidance and support throughout your journey. They will answer your questions, address your concerns, and keep you motivated as you work towards your goals.",
    },
    {
        image: featureIcon3,
        heading: "Food Tracking and Analysis",
        description: "Effortlessly track your food intake using our user-friendly app. Our nutritionists will analyze your data to provide insights into your eating habits, help you identify areas for improvement, and make personalized recommendations.",
    },
    {
        image: featureIcon4,
        heading: "Meal Planning and Recipes",
        description: "Access a vast collection of delicious and healthy recipes tailored to your dietary needs. Our nutritionists will also create personalized meal plans, making it easier for you to stay on track and enjoy nutritious meals.",
    },
    {
        image: featureIcon5,
        heading: "Lifestyle and Behavior Coaching",
        description: "Achieving sustainable results requires more than just a diet plan. Our nutritionists will work with you to develop healthy habits, address emotional eating, and provide strategies to overcome obstacles along the way.",
    },
    {
        image: featureIcon6,
        heading: "Nutritional Education and Workshops",
        description: "Expand your knowledge of nutrition through informative articles and educational workshops. Our nutritionists will equip you with the knowledge and tools to make informed choices for long-term success.",
    },
];

export const BlogData = [
    {
        to: '/',
        image: blogImage1,
        title: 'Weight Loss',
        heading: 'The Benefits of Hydration for Weight Loss',
        description: 'Discover how staying hydrated can support your weight loss goals and improve overall health.',
        avatar: avatar1,
        avatarHeading: 'Emily Johnson',
        avatarText: '23 May 2023 - 5 min read',
    },
    {
        to: '/',
        image: blogImage2,
        title: 'Mindful Eating',
        heading: 'Cultivating a Healthy Relationship with Food',
        description: 'Learn how practicing mindful eating can help you develop a healthier relationship with food and improve your overall well-being.',
        avatar: avatar2,
        avatarHeading: 'Sarah Thompson',
        avatarText: '23 May 2023 - 5 min read',
    },
    {
        to: '/',
        image: blogImage3,
        title: 'Understanding Macronutrients',
        heading: 'Carbohydrates, Proteins, and Fats',
        description: 'Get a comprehensive understanding of macronutrients and their role in your diet for optimal health and weight management.',
        avatar: avatar3,
        avatarHeading: 'Mark Wilson',
        avatarText: '23 May 2023 - 5 min read',
    },
    {
        to: '/',
        image: blogImage4,
        title: 'Healthy Snacks on the Go',
        heading: 'Quick and Nutritious Options',
        description: 'Explore a variety of convenient and healthy snack ideas to keep you fueled throughout the day.',
        avatar: avatar4,
        avatarHeading: 'Emily Johnson',
        avatarText: '23 May 2023 - 5 min read',
    },
];

export const BlogData2 = [
    {
        tag: 'Weight Loss Tips',
        img: blogImage5,
        heading: '10 Effective Strategies for Sustainable Weight Loss',
        description: 'Discover proven strategies for long-term weight loss success. Learn how to create healthy habits, set achievable goals, and make sustainable lifestyle changes.'
    },
    {
        tag: 'Weight Loss Tips',
        img: blogImage6,
        heading: 'The Role of Portion Control in Weight Management',
        description: 'Learn how portion control can help you manage your weight effectively. Find practical tips for controlling portion sizes and avoiding overeating.'
    },
    {
        tag: 'Weight Loss Tips',
        img: blogImage7,
        heading: 'Understanding Emotional Eating and How to Overcome It',
        description: 'Explore the connection between emotions and eating habits. Get valuable insights on how to identify emotional triggers and develop healthier coping mechanisms.'
    },
    {
        tag: 'Weight Loss Tips',
        img: blogImage8,
        heading: 'How to Stay Motivated on Your Weight Loss Journey',
        description: 'Find effective strategies to stay motivated and overcome obstacles during your weight loss journey. Get tips on setting realistic goals, tracking progress, and celebrating achievements.'
    },
    {
        tag: 'Healthy Eating',
        img: blogImage9,
        heading: 'The Benefits of a Plant-Based Diet for Overall Health',
        description: 'Explore the advantages of adopting a plant-based diet. Learn about the potential health benefits, nutrient-rich plant-based foods, and tips for transitioning to a plant-based lifestyle.'
    },
    {
        tag: 'Healthy Eating',
        img: blogImage10,
        heading: 'Understanding Macronutrients: Carbohydrates, Proteins, and Fats',
        description: 'Get a comprehensive overview of macronutrients and their role in a balanced diet. Discover the best sources of each macronutrient and how to incorporate them into your meals.'
    },
    {
        tag: 'Fitness and Exercise',
        img: blogImage11,
        heading: 'Cardio vs. Strength Training: Which Is Better for Weight Loss?',
        description: 'Explore the benefits of both cardio and strength training exercises for weight loss. Find out how to combine them effectively to maximize your results.'
    },
    {
        tag: 'Fitness and Exercise',
        img: blogImage12,
        heading: 'Building a Home Workout Routine: Tips and Best Practices',
        description: 'Discover how to create an effective workout routine at home. Learn about equipment options, exercise techniques, and ways to stay motivated.'
    },
    {
        tag: 'Mindest and Motivation',
        img: blogImage13,
        heading: 'Developing a Positive Body Image and Self-Confidence',
        description: 'Explore techniques for cultivating a positive body image and improving self-confidence. Learn how to embrace your body and appreciate your unique qualities.'
    },
    {
        tag: 'Mindset and Motivation',
        img: blogImage14,
        heading: 'Overcoming Self-Sabotage in Your Weight Loss Journey',
        description: 'Identify self-sabotaging behaviors and learn strategies to overcome them. Discover how to shift your mindset and develop healthier habits.'
    },
    {
        tag: 'Recipes and Meal Planning',
        img: blogImage15,
        heading: 'Healthy and Flavorful Lunch Ideas for a Busy Lifestyle',
        description: 'Discover a variety of tasty and nutritious lunch options that are perfect for those with busy schedules. These recipes are quick to make and packed with essential nutrients.'
    },
    {
        tag: 'Recipes and Meal Planning',
        img: blogImage16,
        heading: 'Satisfying and Nutritious Dinner Recipes for Weight Loss',
        description: 'Find a collection of flavorful dinner recipes that are both satisfying and supportive of your weight loss goals. These recipes are designed to be healthy and delicious.'
    },
]

export const PricingData = {
    monthly: [
        {
            heading: "Basic Plan",
            text: "Up to 50% off on Yearly Plan",
            description: "Get started on your health journey with our Basic Plan. It includes personalized nutrition coaching, access to our app, meal planning assistance, and email support.",
            price: "$49",
            month: "/month",
        },
        {
            heading: "Premium Plan",
            text: "Up to 50% off on Yearly Plan",
            description: "Upgrade to our Premium Plan for enhanced features. In addition to the Basic Plan, you'll receive video consultations, priority support, and personalized recipe recommendations.",
            price: "$79",
            month: "/month",
        },
        {
            heading: "Ultimate Plan",
            text: "Up to 50% off on Yearly Plan",
            description: "Experience the full benefits of personalized nutrition coaching with our Ultimate Plan. Enjoy all the features of the Premium Plan, along with 24/7 chat support and exclusive workshops.",
            price: "$99",
            month: "/month",
        },
    ],
    yearly: [
        {
            heading: "Basic Plan",
            text: "Up to 50% off on Yearly Plan",
            description: "Get started on your health journey with our Basic Plan. It includes personalized nutrition coaching, access to our app, meal planning assistance, and email support.",
            price: "$149",
            month: "/year",
        },
        {
            heading: "Premium Plan",
            text: "Up to 50% off on Yearly Plan",
            description: "Upgrade to our Premium Plan for enhanced features. In addition to the Basic Plan, you'll receive video consultations, priority support, and personalized recipe recommendations.",
            price: "$179",
            month: "/year",
        },
        {
            heading: "Ultimate Plan",
            text: "Up to 50% off on Yearly Plan",
            description: "Experience the full benefits of personalized nutrition coaching with our Ultimate Plan. Enjoy all the features of the Premium Plan, along with 24/7 chat support and exclusive workshops.",
            price: "$199",
            month: "/year",
        },
    ],
};

export const TestimonialData = [
    {
        description: "I can't thank Nutritionist enough for their personalized nutrition coaching. It has completely transformed my approach to food and helped me shed those extra pounds. Highly recommended!",
        avatar: testimonialImage1,
        name: "Jennifer Anderson",
    },
    {
        description: "Nutritionist has been a game-changer for me. The expert guidance and support I received from their team made my weight loss journey so much easier. Thank you!",
        avatar: testimonialImage2,
        name: "Robert Johnson",
    },
    {
        description: "I had struggled with my weight for years until I found Nutritionist. Their personalized approach and tailored nutrition plan made all the difference. I've never felt better!",
        avatar: testimonialImage3,
        name: "Emily Davis",
    },
    {
        description: "I can't thank Nutritionist enough for their personalized nutrition coaching. It has completely transformed my approach to food and helped me shed those extra pounds. Highly recommended!",
        avatar: testimonialImage1,
        name: "Jennifer Anderson",
    },
    {
        description: "Nutritionist has been a game-changer for me. The expert guidance and support I received from their team made my weight loss journey so much easier. Thank you!",
        avatar: testimonialImage2,
        name: "Robert Johnson",
    },
    {
        description: "I had struggled with my weight for years until I found Nutritionist. Their personalized approach and tailored nutrition plan made all the difference. I've never felt better!",
        avatar: testimonialImage3,
        name: "Emily Davis",
    },
];

export const OurStoryData = [
    {
        image: ourStoryImage1,
        heading: "Inspiring Transformations Story",
        description: "Nutritionist continues to empower individuals to transform their lives through personalized nutrition coaching. With an expanding client base and a growing team of experts, we remain committed to our goal of helping people lose weight, improve their health, and lead happier, more fulfilling lives. Our journey of inspiring transformations continues, one client at a time.",
        date: "July 1, 2025",
    },
    {
        image: ourStoryImage2,
        heading: "Recognition and Accolades Story",
        description: "Nutritionist received industry recognition for its excellence in personalized nutrition coaching. Our innovative approach and dedication to client success earned us accolades and solidified our position as a leading provider in the field.",
        date: "March 10, 2023",
    },
    {
        image: ourStoryImage3,
        heading: "Continued Growth Story",
        description: "Nutritionist celebrated serving over 5,000 clients, a testament to our commitment to helping individuals achieve their health and weight loss goals. This milestone highlighted the positive impact we have made on the lives of thousands of people.",
        date: "November 2, 2021",
    },
    {
        image: ourStoryImage4,
        heading: "Collaborating for Success Story",
        description: "Nutritionist established partnerships with renowned health professionals, including nutritionists, dietitians, and wellness experts. These collaborations allowed us to incorporate diverse perspectives and expertise, ensuring the highest level of guidance for our clients.",
        date: "July 15, 2019",
    },
    {
        image: ourStoryImage5,
        heading: "Enhanced Support Story",
        description: "In response to the growing demand for personalized nutrition coaching, Nutritionist expanded its team of qualified nutritionists and dietitians. This milestone enabled us to provide even more individualized care and support to our clients.",
        date: "April 1, 2018",
    },
    {
        image: ourStoryImage6,
        heading: "Innovating for Clients Story",
        description: "Nutritionist introduced a mobile app, revolutionizing the way clients engage with their personalized nutrition plans. The app allowed for easy tracking of progress, access to resources, and seamless communication with their dedicated nutrition coaches.",
        date: "January 20, 2017",
    },
    {
        image: ourStoryImage7,
        heading: "Celebrating Success Stories",
        description: "Nutritionist celebrated its 500th client success story. These stories showcased the positive impact of personalized nutrition coaching on individuals' lives, further motivating our team to continue providing exceptional services.",
        date: "September 5, 2015",
    },
    {
        image: ourStoryImage8,
        heading: "Expanding Reach Story",
        description: "Nutritionist expanded its services by launching an online platform, allowing individuals from all over the world to access personalized nutrition plans and expert guidance. This milestone brought convenience and accessibility to our growing client base.",
        date: "June 10, 2014",
    },
    {
        image: ourStoryImage9,
        heading: "Research and Expertise Story",
        description: "After extensive research and collaborating with nutrition experts, Sarah Mitchell and her team developed a comprehensive program rooted in scientific knowledge and evidence-based strategies. This milestone marked the establishment of Nutritionist as a trusted source of personalized nutrition coaching.",
        date: "March 15, 2012",
    },
    {
        image: ourStoryImage10,
        heading: "The Inception Story",
        description: "On this day, Nutritionist was born with the vision of helping individuals achieve their weight loss and health goals through personalized nutrition coaching. The founder, Sarah Mitchell, recognized the need for a sustainable and effective approach to healthy living, and thus began the journey of Nutritionist.",
        date: "January 1, 2010",
    },
];

export const AchievmentData = [
    {
        image: featureIcon1,
        heading: "10,000+ Transformations",
        description: "Our personalized nutrition plans have helped thousands of individuals reach their weight loss goals and maintain a healthy lifestyle.",
    },
    {
        image: featureIcon2,
        heading: "Recognition for Excellence",
        description: "Nutritionist has been recognized as a leading provider of personalized nutrition coaching, receiving accolades for our innovative approach and commitment to client success.",
    },
    {
        image: featureIcon3,
        heading: "Positive Client Reviews",
        description: "We have received numerous testimonials from satisfied clients who have experienced significant improvements in their health, weight, and overall well-being through our coaching program.",
    },
    {
        image: featureIcon4,
        heading: "Collaborate With Top Health Experts.",
        description: "Nutritionist has established partnerships with respected nutritionists, dietitians, and health experts to ensure that our clients receive the highest quality guidance and support.",
    },
];

export const TeamData = {
    managementTeam: [
        {
            image: teamImage1,
            heading: "Sarah Mitchell",
            text: "Founder and CEO",
        },
        {
            image: teamImage2,
            heading: "Emily Thompson",
            text: "Chief Operating Officer",
        },
        {
            image: teamImage3,
            heading: "John Davis",
            text: "Chief Financial Officer",
        },
        {
            image: teamImage4,
            heading: "Rachel Adams",
            text: "Chief Marketing Officer",
        },
    ],
    nutritionistsDietitians: [
        {
            image: teamImage2,
            heading: "Emily Thompson",
            text: "Chief Operating Officer",
        },
        {
            image: teamImage3,
            heading: "John Davis",
            text: "Chief Financial Officer",
        },
        {
            image: teamImage4,
            heading: "Rachel Adams",
            text: "Chief Marketing Officer",
        },
    ],
    customerSupport: [
        {
            image: teamImage2,
            heading: "Emily Thompson",
            text: "Chief Operating Officer",
        },
    ],
    marketingCommunications: [
        {
            image: teamImage3,
            heading: "John Davis",
            text: "Chief Financial Officer",
        },
        {
            image: teamImage4,
            heading: "Rachel Adams",
            text: "Chief Marketing Officer",
        },
    ],
    technologyDevelopment: [
        {
            image: teamImage1,
            heading: "Sarah Mitchell",
            text: "Founder and CEO",
        },
    ],
};

export const ProcessPageData = [
    {
        image: featureIcon1,
        heading: "Initial Consultation",
        description: "We start by scheduling an initial consultation, either in person or through a convenient online meeting. During this session, we will discuss your health history, lifestyle, goals, and any specific dietary requirements.",
    },
    {
        image: featureIcon1,
        heading: "Assessing Your Needs",
        description: "Our team of experienced nutritionists and dietitians will conduct a thorough assessment of your nutritional needs and create a personalized plan tailored to your unique requirements.",
    },
    {
        image: featureIcon1,
        heading: "Personalized Nutrition Plan",
        description: "Based on the information gathered, we will develop a personalized nutrition plan that takes into account your dietary preferences, lifestyle, and health goals. This plan will provide you with clear guidelines on what to eat, portion sizes, and meal timing.",
    },
    {
        image: featureIcon1,
        heading: "Meal Planning and Recipes",
        description: "To make your journey easier, we will provide you with a variety of delicious and nutritious meal options, along with recipes that align with your personalized nutrition plan.",
    },
    {
        image: featureIcon1,
        heading: "Ongoing Support",
        description: "Throughout your journey, our team of nutrition experts will be there to provide ongoing support, answer your questions, and offer guidance. We believe in the power of continuous encouragement to help you stay motivated and achieve long-term success.",
    },
    {
        image: featureIcon1,
        heading: "Progress Tracking",
        description: "We encourage you to track your progress using our user-friendly mobile app or website tools. You can log your meals, monitor your weight, and track your physical activity, allowing you to have a clear picture of your progress and make any necessary adjustments.",
    },
    {
        image: featureIcon1,
        heading: "Regular Check-ins",
        description: "We will schedule regular check-ins to review your progress, address any concerns, and make any necessary adjustments to your nutrition plan. Our goal is to ensure that you are consistently moving towards your desired outcomes.",
    },
    {
        image: featureIcon1,
        heading: "Education and Resources",
        description: "Along the way, we will provide you with educational resources, such as articles, guides, and videos, to enhance your understanding of nutrition and empower you to make informed choices for a healthier lifestyle.",
    },
    {
        image: featureIcon1,
        heading: "Fine-Tuning and Adjustments",
        description: "As your journey progresses and your goals evolve, we will fine-tune and make adjustments to your nutrition plan to ensure that it continues to align with your changing needs.",
    },
    {
        image: featureIcon1,
        heading: "Sustainable Lifestyle Habits",
        description: "Our ultimate goal is to help you develop sustainable lifestyle habits that will support your long-term health and wellness. We will equip you with the knowledge and skills to maintain your progress even after you've completed the program.",
    },
];

export const PricingPageData = {
    monthly: [
        {
            heading: "Basic Plan",
            text: "Up to 50% off on Yearly Plan",
            features: [
                "Personalized nutrition plan tailored to your goals and dietary preferences.",
                "Access to our mobile app for convenient meal tracking and progress monitoring.",
                "Email support to address your questions and concerns.",
                "Regular check-ins with a dedicated nutritionist to review your progress and provide guidance.",
            ],
            price: "$49",
            month: "/month",
        },
        {
            heading: "Premium Plan",
            text: "Up to 50% off on Yearly Plan",
            features: [
                "All the features included in the Basic Plan.",
                "One-on-one video consultations with your dedicated nutritionist for more personalized guidance and support.",
                "Recipe recommendations and meal planning assistance.",
                "Priority email support for quicker responses to your inquiries.",
                "Educational resources and guides to deepen your understanding of nutrition and healthy habits.",
            ],
            price: "$79",
            month: "/month",
        },
        {
            heading: "Ultimate Plan",
            text: "Up to 50% off on Yearly Plan",
            features: [
                "All the features included in the Plus Plan.",
                "Unlimited access to video consultations with your dedicated nutritionist for ongoing support and accountability.",
                "Advanced progress tracking tools to monitor your weight, body measurements, and fitness goals.",
                "Customized meal plans and recipe suggestions based on your preferences and nutritional needs.",
                "Priority email and phone support for immediate assistance.",
            ],
            description: "The Premium Plan is designed for individuals who are committed to achieving significant results and require the highest level of support and personalization.",
            price: "$99",
            month: "/month",
        },
    ],
    yearly: [
        {
            heading: "Basic Plan",
            text: "Up to 50% off on Yearly Plan",
            features: [
                "Personalized nutrition plan tailored to your goals and dietary preferences.",
                "Access to our mobile app for convenient meal tracking and progress monitoring.",
                "Email support to address your questions and concerns.",
                "Regular check-ins with a dedicated nutritionist to review your progress and provide guidance.",
            ],
            price: "$149",
            month: "/month",
        },
        {
            heading: "Premium Plan",
            text: "Up to 50% off on Yearly Plan",
            features: [
                "All the features included in the Basic Plan.",
                "One-on-one video consultations with your dedicated nutritionist for more personalized guidance and support.",
                "Recipe recommendations and meal planning assistance.",
                "Priority email support for quicker responses to your inquiries.",
                "Educational resources and guides to deepen your understanding of nutrition and healthy habits.",
            ],
            price: "$179",
            month: "/month",
        },
        {
            heading: "Ultimate Plan",
            text: "Up to 50% off on Yearly Plan",
            features: [
                "All the features included in the Plus Plan.",
                "Unlimited access to video consultations with your dedicated nutritionist for ongoing support and accountability.",
                "Advanced progress tracking tools to monitor your weight, body measurements, and fitness goals.",
                "Customized meal plans and recipe suggestions based on your preferences and nutritional needs.",
                "Priority email and phone support for immediate assistance.",
            ],
            description: "The Premium Plan is designed for individuals who are committed to achieving significant results and require the highest level of support and personalization.",
            price: "$199",
            month: "/month",
        },
    ]
};

export const PricingComparisonData = {
    features: [
        "Personalized Nutrition Plan",
        "Mobile App Access",
        "Email Support",
        "One-on-One Video Consultations",
        "Recipe Recommendations and Meal Planning",
        "Priority Support",
        "Educational Resources and Guides",
        "Advanced Progress Tracking Tools",
        "Customized Meal Plans and Recipe Suggestions",
        "Phone Support",
    ],
    plans: [
        {
            title: "Basic Plan",
            availability: [true, true, true, false, false, false, true, false, false, false],
        },
        {
            title: "Premium Plan",
            availability: [true, true, true, true, true, true, true, true, true, false],
        },
        {
            title: "Ultimate Plan",
            availability: [true, true, true, true, true, true, true, true, true, true],
        },
    ]
};

export const FAQData = [
    {
        question: "What is personalized nutrition coaching?",
        answer: "Personalized nutrition coaching involves creating a customized nutrition plan based on your unique goals, preferences, and dietary requirements. Our team of experts will work closely with you to develop a plan that fits your lifestyle and helps you achieve optimal health and wellness."
    },
    {
        question: "How can nutrition coaching help me lose weight?",
        answer: "Nutrition coaching can provide you with the knowledge, tools, and support needed to make healthier food choices, manage portion sizes, and develop sustainable eating habits. Our coaches will guide you through the process, helping you set realistic goals and providing accountability along the way."
    },
    {
        question: "Can I still enjoy my favorite foods while on a nutrition plan?",
        answer: "Absolutely! Our approach to nutrition coaching focuses on balance and moderation. We believe in creating a plan that allows you to enjoy your favorite foods while still making healthier choices overall. Our coaches will help you find ways to incorporate your favorite foods into your plan without derailing your progress."
    },
    {
        question: "How often will I have contact with my nutritionist?",
        answer: "The frequency of contact with your nutritionist can vary based on your chosen plan and individual needs. Typically, we recommend regular check-ins, which can be weekly or bi-weekly, to monitor your progress, address any concerns, and make necessary adjustments to your nutrition plan."
    },
    {
        question: "How long will it take to see results?",
        answer: "The timeline for seeing results can vary depending on various factors, including your starting point, goals, and adherence to the nutrition plan. While some individuals may notice changes within a few weeks, sustainable weight loss and improved health typically occur over a longer period. Our coaches will work with you to set realistic expectations and celebrate your progress along the way."
    },
    {
        question: "Are the meal plans and recipes provided suitable for vegetarians or vegans?",
        answer: "Yes, our meal plans and recipes can be customized to accommodate vegetarian or vegan dietary preferences. Our nutritionists will work with you to create a plan that aligns with your specific dietary needs and preferences.",
    },
]