document.addEventListener('DOMContentLoaded', () => {
    const chatBubble = document.getElementById('chat-bubble');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const suggestionsContainer = document.getElementById('intent-suggestions');

    let isChatOpen = false;
    let currentStep = 'WELCOME';
    let leadData = {
        name: '',
        business: '',
        leads: '',
        contact: ''
    };

    // --- Core UI Logic ---

    const toggleChat = () => {
        isChatOpen = !isChatOpen;
        chatWindow.classList.toggle('active', isChatOpen);
        if (isChatOpen && chatMessages.children.length === 0) {
            triggerStep('WELCOME');
        }
    };

    chatBubble.addEventListener('click', toggleChat);
    closeChat.addEventListener('click', toggleChat);

    const appendMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = sender === 'bot' ? 'message bot-message' : 'message user-message';
        // Handle line breaks
        msgDiv.innerHTML = text.replace(/\n/g, '<br>');
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const showTypingIndicator = () => {
        const indicator = document.createElement('div');
        indicator.className = 'typing-indicator';
        indicator.id = 'typing-indicator';
        indicator.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
        chatMessages.appendChild(indicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return indicator;
    };

    const sendBotMessage = (text, suggestions = []) => {
        const indicator = showTypingIndicator();
        
        setTimeout(() => {
            indicator.remove();
            appendMessage(text, 'bot');
            
            // Handle suggestions
            suggestionsContainer.innerHTML = '';
            suggestions.forEach(label => {
                const btn = document.createElement('button');
                btn.className = 'suggestion-btn';
                btn.textContent = label;
                btn.onclick = () => handleUserInput(label);
                suggestionsContainer.appendChild(btn);
            });
        }, 800);
    };

    const handleUserInput = (text) => {
        if (!text.trim()) return;
        appendMessage(text, 'user');
        userInput.value = '';
        suggestionsContainer.innerHTML = '';
        
        processResponse(text);
    };

    sendBtn.addEventListener('click', () => handleUserInput(userInput.value));
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserInput(userInput.value);
    });

    // --- Funnel Logic (10-Step Funnel) ---

    const triggerStep = (step, customData = null) => {
        currentStep = step;

        switch (step) {
            case 'WELCOME':
                sendBotMessage("Hi 👋 Welcome!\nAre you looking to grow your business with AI automation?", [
                    "🚀 Yes, I want automation",
                    "💰 Check Pricing",
                    "🤖 Explore Services",
                    "📞 AI Calling Agent",
                    "👀 Just Looking"
                ]);
                break;

            case 'PRICING':
                sendBotMessage("Great question 👍\nOur pricing depends on your business needs and level of automation.\n\nStarter: Basic chatbot + automation\nGrowth: Lead generation + follow-ups\nAdvanced: Full business automation + integrations\n\n💡 Most clients invest based on ROI (returns)\n\nWhat type of business do you run? So I can suggest exact pricing.");
                currentStep = 'INDUSTRY_SELECT';
                break;

            case 'SERVICES':
                sendBotMessage("Here’s what we offer 👇\n\n• AI Chatbots (Website / WhatsApp)\n• Lead Generation Systems\n• CRM Automation\n• Email & WhatsApp Automation\n• AI Voice Calling Agents 📞\n• Custom AI Solutions\n\nWhich one are you interested in?", [
                    "AI Chatbots", "Lead Gen", "CRM", "AI Voice Agent", "Other"
                ]);
                break;

            case 'AI_VOICE':
                sendBotMessage("🔥 AI Voice Agents are one of our most powerful solutions!\n\nThey can:\n✅ Call your leads automatically\n✅ Talk like a real human\n✅ Book appointments\n✅ Follow up with customers\n\nPerfect for: Real Estate, Agencies, Clinics, Service businesses.\n\nDo you want this for your business?", [
                    "Yes 🔥", "Tell Me More"
                ]);
                break;

            case 'JUST_LOOKING':
                sendBotMessage("No worries 😊\nI can show you how AI can increase your revenue and save time.", [
                    "Show Me", "Maybe Later"
                ]);
                break;

            case 'INDUSTRY_SELECT':
                sendBotMessage("To give you the best solution — what industry are you in?", [
                    "🛒 E-commerce", "🏢 Agency", "🏥 Healthcare", "🏠 Real Estate", "🏪 Local Business", "📚 Education", "Other"
                ]);
                break;

            case 'CUSTOM_SOLUTION':
                const industry = customData || "your Business";
                let pitch = `Perfect 👍 For ${industry}, we can build specialized AI systems to scale your operations. Many businesses are already using this to scale 🚀`;
                
                if (industry.includes('E-commerce')) {
                    pitch = "Perfect 👍 For E-commerce, we can build:\n• AI chatbot for customer support\n• Abandoned cart recovery automation\n• WhatsApp order confirmations\n• Upsell & follow-up system\n\nThis can increase your sales automatically 💰";
                } else if (industry.includes('Agency')) {
                    pitch = "Great 🔥 For agencies:\n• AI lead qualification chatbot\n• Automated follow-ups\n• CRM pipeline automation\n• Appointment booking system\n\nYou’ll get more clients without manual work";
                } else if (industry.includes('Healthcare')) {
                    pitch = "For clinics & healthcare:\n• Appointment booking bot\n• Patient reminders\n• AI voice calling for confirmations\n• WhatsApp communication";
                } else if (industry.includes('Real Estate')) {
                    pitch = "Real estate automation includes:\n• AI calling agents for leads 📞\n• Property inquiry chatbot\n• Lead follow-up system\n• Visit scheduling";
                } else if (industry.includes('Local Business')) {
                    pitch = "For local businesses:\n• WhatsApp automation\n• Review collection system\n• Customer support chatbot\n• Booking system";
                }
                
                sendBotMessage(pitch);
                setTimeout(() => triggerStep('PROBLEM_SELECT'), 1500);
                break;

            case 'PROBLEM_SELECT':
                sendBotMessage("What’s your biggest challenge right now?", [
                    "Not getting enough leads",
                    "Too much manual work",
                    "Slow response to clients",
                    "Losing potential customers",
                    "Not sure"
                ]);
                break;

            case 'VALUE_PITCH':
                sendBotMessage("Got it 👍\nBased on your needs, we can create a custom AI system that:\n\n✅ Works 24/7 for you\n✅ Saves 10–20 hours of manual work per week ⏳\n✅ Converts more leads into clients\n✅ Automates your business completely\n\nLet’s build a custom plan for your business 🚀\nCan I get a few details?\n\nWhat is your Name?", []);
                currentStep = 'LEAD_NAME';
                break;

            case 'LEAD_BUSINESS':
                sendBotMessage("Great! And what is your Business Name?");
                break;

            case 'LEAD_LEADS':
                sendBotMessage("How many monthly leads do you currently get? (This helps us plan the scale)");
                break;

            case 'LEAD_CONTACT':
                sendBotMessage("Perfect. Lastly, what is your WhatsApp or Email so we can send the strategy?");
                break;

            case 'BOOKING':
                sendBotMessage("All set! 👍 Our team will create a strategy tailored for you.\n\nWould you like to book a FREE consultation call?", [
                    "📅 Book Now", "Ask More Questions"
                ]);
                break;

            case 'EXIT_RECOVERY':
                sendBotMessage("Before you go 👀\nWant a FREE AI automation idea for your business?", ["Yes, show me", "Maybe Later"]);
                break;
        }
    };

    const processResponse = (input) => {
        const text = input.toLowerCase();

        // Global Objection / Help keywords
        if (text.includes('price') && currentStep !== 'PRICING') {
            triggerStep('PRICING');
            return;
        }
        if (text.includes('confus') || text.includes('not sure')) {
            sendBotMessage("No worries 🙂\nThat’s exactly why we offer a free strategy call. Would you like to jump to booking?", ["📅 Book Now", "Continue here"]);
            return;
        }

        // State Machine Handling
        switch (currentStep) {
            case 'WELCOME':
                if (text.includes('yes') || text.includes('automation')) triggerStep('INDUSTRY_SELECT');
                else if (text.includes('pricing')) triggerStep('PRICING');
                else if (text.includes('services')) triggerStep('SERVICES');
                else if (text.includes('voice') || text.includes('calling')) triggerStep('AI_VOICE');
                else if (text.includes('looking')) triggerStep('JUST_LOOKING');
                else triggerStep('INDUSTRY_SELECT');
                break;

            case 'SERVICES':
            case 'AI_VOICE':
            case 'JUST_LOOKING':
                if (text.includes('show') || text.includes('yes') || text.includes('more') || text.includes('agent')) triggerStep('INDUSTRY_SELECT');
                else triggerStep('INDUSTRY_SELECT');
                break;

            case 'INDUSTRY_SELECT':
                triggerStep('CUSTOM_SOLUTION', input);
                break;

            case 'PROBLEM_SELECT':
                triggerStep('VALUE_PITCH');
                break;

            case 'LEAD_NAME':
                leadData.name = input;
                triggerStep('LEAD_BUSINESS');
                currentStep = 'LEAD_BUSINESS';
                break;

            case 'LEAD_BUSINESS':
                leadData.business = input;
                triggerStep('LEAD_LEADS');
                currentStep = 'LEAD_LEADS';
                break;

            case 'LEAD_LEADS':
                leadData.leads = input;
                triggerStep('LEAD_CONTACT');
                currentStep = 'LEAD_CONTACT';
                break;

            case 'LEAD_CONTACT':
                leadData.contact = input;
                console.log("Captured Lead:", leadData);
                triggerStep('BOOKING');
                break;

            case 'BOOKING':
                if (text.includes('book')) {
                    sendBotMessage("Awesome 🚀\nBook your call here: [Link: https://calendly.com/agency]");
                    setTimeout(() => triggerStep('EXIT_RECOVERY'), 5000);
                } else {
                    sendBotMessage("No problem! We'll reach out to your contact info provided soon.");
                    setTimeout(() => triggerStep('EXIT_RECOVERY'), 3000);
                }
                break;
            
            case 'EXIT_RECOVERY':
                if (text.includes('yes')) {
                    sendBotMessage("Here is a free idea: Implement a WhatsApp Lead Scraper that captures missed calls and automatically sends a greeting. This saves hours of manual follow-up! ⏳");
                } else {
                    sendBotMessage("Have a great day! 👋");
                }
                break;

            default:
                sendBotMessage("Got it 👍 Let me help you with that.", ["Explore Services", "Book Call"]);
        }
    };
});
