import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import AIGuestFriendBuilder from "../components/GuestDemo/AIGuestFriendBuilder";
import AIGuestDemoChat from "../components/GuestDemo/AIGuestDemoChat";
import AIDemoFriendsShowcase from "../components/GuestDemo/AIDemoFriendsShowcase";
import DemoSmartWellnessAnalytics from "../components/GuestDemo/DemoSmartWellnessAnalytics";

// Import all your images (save these to src/assets/)
import heroDemoImg from '../assets/hero-demo.png';
import emmaAvatarImg from '../assets/emma-avatar.png';
import alexAvatarImg from '../assets/alex-avatar.png';
import wellnessDemoImg from '../assets/wellness-demo.png';
import chatInterfaceImg from '../assets/chat-interface.png';
// Cartoon testimonial avatars
import sarahCartoonImg from '../assets/sarah-cartoon.png';
import mikeCartoonImg from '../assets/mike-cartoon.png';
import lisaCartoonImg from '../assets/lisa-cartoon.png';

import {
  MessageCircle,
  Heart,
  Users,
  Zap,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Bot,
} from "lucide-react";

const moods = [
  { mood: "Great", emoji: "😊", color: "hover:bg-green-100" },
  { mood: "Okay", emoji: "😐", color: "hover:bg-blue-100" },
  { mood: "Down", emoji: "😔", color: "hover:bg-gray-100" },
  { mood: "Stressed", emoji: "😤", color: "hover:bg-red-100" },
  { mood: "Tired", emoji: "😴", color: "hover:bg-purple-100" },
  { mood: "Thoughtful", emoji: "🤔", color: "hover:bg-yellow-100" },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [builderOpen, setBuilderOpen] = useState(false);
  const [guestFriend, setGuestFriend] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedMood, setSelectedMood] = useState(null);

  useEffect(() => {
    if (user) {
      navigate("/app/dashboard");
    }
  }, [user, navigate]);

  const features = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Empathetic AI Friends",
      description:
        "Create caring AI companions who understand your emotions and provide genuine support.",
      gradient: "from-pink-400 to-rose-400"
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Natural Conversations",
      description:
        "Chat naturally with AI friends who remember your history and adapt to your mood.",
      gradient: "from-blue-400 to-cyan-400"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Multiple Personalities",
      description:
        "Choose from different AI personalities or create custom ones that match your needs.",
      gradient: "from-purple-400 to-indigo-400"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Smart Analytics",
      description:
        "Track your emotional journey with insights and analytics from your AI conversations.",
      gradient: "from-yellow-400 to-orange-400"
    },
  ];

  const testimonials = [
    {
      name: "Sarah M.",
      text: "Emma has been like a real friend to me. She remembers everything and always knows what to say.",
      avatar: sarahCartoonImg,
      role: "Student"
    },
    {
      name: "Mike R.",
      text: "Alex keeps me motivated and helps me reach my goals. It's like having a personal coach!",
      avatar: mikeCartoonImg,
      role: "Entrepreneur"
    },
    {
      name: "Lisa K.",
      text: "I love how my AI friends adapt to my mood. When I'm down, they're supportive. When I'm excited, they celebrate with me!",
      avatar: lisaCartoonImg,
      role: "Designer"
    },
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-pink-50 relative overflow-hidden">
        {/* Floating background elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-orange-300 to-yellow-300 rounded-full opacity-20 blur-3xl animate-pulse delay-700"></div>

        {/* Enhanced Header */}
        <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer hover:scale-105 transition-transform duration-300" onClick={() => navigate('/')}>
              <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full flex items-center justify-center shadow-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                  Lovable AI Friends
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate("/login")}
                className="text-gray-700 hover:text-gray-900 font-medium px-4 py-2 rounded-xl hover:bg-gray-100 transition-all duration-300"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="btn-primary shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Get Started
                <Sparkles className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        </header>

        {/* Enhanced Hero Section */}
        <section className="relative max-w-7xl mx-auto px-6 pt-20 pb-32">
          <div className="text-center mb-16">
            {/* Hero Image */}
            <div className="mb-12 relative">
              <img
                src={heroDemoImg}
                alt="AI Friends Hero"
                className="w-80 h-auto mx-auto rounded-3xl drop-shadow-2xl transition-all duration-700 hover:scale-110 hover:rotate-1"
              />
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-bounce shadow-lg"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-pink-400 rounded-full animate-ping"></div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Create Your Perfect
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 animate-pulse">
                AI Friends
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Design unique AI companions with distinct personalities. Chat one-on-one or create groups where your friends interact with each other. 
              <span className="font-semibold text-pink-600"> It's like having a supportive social circle that's always there for you.</span>
            </p>

            {/* Enhanced Mood Check-in */}
            <div className="my-8 max-w-2xl mx-auto bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
              <h3 className="mb-6 font-bold text-xl text-gray-800 flex items-center justify-center">
                <Heart className="w-5 h-5 mr-2 text-pink-500" />
                How are you feeling today?
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {moods.map((m) => (
                  <button
                    key={m.mood}
                    className={`mood-btn px-4 py-3 rounded-2xl text-xl flex flex-col items-center border-2 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 ${
                      selectedMood === m.mood 
                        ? "bg-orange-200 border-orange-400 shadow-lg scale-105" 
                        : `bg-white border-gray-200 ${m.color} hover:shadow-md`
                    }`}
                    onClick={() => setSelectedMood(m.mood)}
                    aria-label={m.mood}
                  >
                    <span className="text-3xl mb-1">{m.emoji}</span>
                    <span className="text-xs font-semibold">{m.mood}</span>
                  </button>
                ))}
              </div>
              {selectedMood && (
                <div className="text-lg mt-4 text-gray-700 font-medium">
                  ✨ You feel "{selectedMood}" today. Let's find an AI friend to match your mood!
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate("/register")}
                className="btn-primary text-lg px-8 py-4 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Create Your First Friend
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button
                onClick={() => setBuilderOpen(true)}
                className="btn-secondary text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Try Demo
              </button>
            </div>

            {/* Enhanced Demo Preview with Emma Avatar */}
            <div className="mt-12 bg-white rounded-3xl shadow-2xl p-6 max-w-md mx-auto transform hover:scale-102 transition-all duration-500">
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src={emmaAvatarImg} 
                  alt="Emma"
                  className="w-12 h-12 rounded-full shadow-lg ring-4 ring-pink-200"
                />
                <div>
                  <p className="font-semibold text-lg text-gray-900">Emma</p>
                  <p className="text-sm text-pink-600 font-medium">💝 Empathetic AI Friend</p>
                </div>
                <div className="ml-auto">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-gray-100 rounded-2xl p-3 text-left shadow-sm">
                  <p className="text-sm font-medium">Hi! I'm Emma! How was your day? 😊</p>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl p-3 text-right ml-8 shadow-lg">
                  <p className="text-sm font-medium">It was good, but a bit busy. How about you?</p>
                </div>
                <div className="bg-gray-100 rounded-2xl p-3 text-left shadow-sm">
                  <p className="text-sm font-medium">I'm glad to hear it! I had a busy day too. Anything interesting happen? ✨</p>
                </div>
              </div>
              <div className="mt-4 flex items-center text-xs text-gray-500">
                <div className="flex space-x-1">
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                </div>
                <span className="ml-2 font-medium">Emma is typing...</span>
              </div>
            </div>
          </div>

          {/* AI Demo showcase */}
          <AIDemoFriendsShowcase />
          <DemoSmartWellnessAnalytics />
        </section>

        {/* Interactive Chat Interface Demo */}
        <section className="py-24 bg-gradient-to-r from-purple-100 to-pink-100">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Interactive Chat Experience</h2>
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <img 
                src={chatInterfaceImg} 
                alt="Interactive Chat Interface"
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>

        {/* Wellness Analytics Demo */}
        <section className="py-24">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Smart Wellness Analytics</h2>
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden p-8">
              <img 
                src={wellnessDemoImg} 
                alt="Wellness Analytics Dashboard"
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </section>

        {/* Enhanced Features Section */}
        <section className="bg-white py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-50"></div>
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose Lovable AI Friends?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experience the future of AI companionship with features designed for meaningful connections.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white text-center p-6 rounded-3xl hover:bg-gray-50 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 shadow-lg hover:shadow-2xl group"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Simple, Transparent Pricing
              </h2>
              <p className="text-xl text-gray-600">
                Start free, upgrade when you need more conversations.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Free Plan */}
              <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Free</h3>
                <div className="text-3xl font-bold text-gray-900 mb-6">
                  $0<span className="text-lg text-gray-600">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>3 AI Friends</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>50 messages/day</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>Basic personalities</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>Mood tracking</span>
                  </li>
                </ul>
                <button onClick={() => navigate("/register")} className="w-full btn-secondary">
                  Get Started
                </button>
              </div>
              {/* Premium Plan */}
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-8 text-white relative shadow-2xl transform hover:scale-105 transition-all duration-300">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-semibold shadow-lg">Most Popular</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Premium</h3>
                <div className="text-3xl font-bold mb-6">
                  $9.99<span className="text-lg opacity-90">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-white mr-3" />
                    <span>Unlimited messages</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-white mr-3" />
                    <span>All AI personalities</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-white mr-3" />
                    <span>Custom traits</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-white mr-3" />
                    <span>Voice messages</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-white mr-3" />
                    <span>Advanced analytics</span>
                  </li>
                </ul>
                <button
                  onClick={() => navigate("/register")}
                  className="w-full bg-white text-purple-600 font-semibold py-3 rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
                >
                  Start Premium
                </button>
              </div>
              {/* Pro Plan */}
              <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Pro</h3>
                <div className="text-3xl font-bold text-gray-900 mb-6">
                  $19.99<span className="text-lg text-gray-600">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>Everything in Premium</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>Unlimited custom friends</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>Group conversations</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>API access</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span>Priority support</span>
                  </li>
                </ul>
                <button onClick={() => navigate("/register")} className="w-full btn-secondary">
                  Go Pro
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Testimonials with Cartoon Avatars */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Loved by Thousands
              </h2>
              <p className="text-xl text-gray-600">
                See what our users say about their AI friends.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-50 rounded-3xl p-6 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-500">
                  <p className="text-gray-700 mb-4 italic text-lg">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full mr-4 shadow-lg"
                    />
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-orange-400 to-pink-500 py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Meet Your New AI Friends?
            </h2>
            <p className="text-xl text-white opacity-90 mb-8">
              Join thousands of users who have found companionship, support, and joy with their AI friends.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate("/register")}
                className="bg-white text-orange-600 font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors text-lg shadow-lg hover:shadow-xl transform hover:scale-105 duration-300"
              >
                Create Your First Friend Free
              </button>
              <button
                onClick={() => navigate("/login")}
                className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-orange-600 transition-colors text-lg shadow-lg hover:shadow-xl transform hover:scale-105 duration-300"
              >
                Login to Continue
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">😊</span>
              </div>
              <h3 className="text-2xl font-bold">Lovable AI Friends</h3>
            </div>
            <p className="text-gray-400 mb-6">
              Creating meaningful connections through AI companionship.
            </p>
            <div className="flex justify-center space-x-8 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <AIGuestFriendBuilder
        open={builderOpen}
        onClose={() => setBuilderOpen(false)}
        onCreate={(friend) => {
          setBuilderOpen(false);
          setGuestFriend(friend);
          setChatOpen(true);
        }}
      />
      <AIGuestDemoChat
        open={chatOpen}
        friend={guestFriend}
        onClose={() => setChatOpen(false)}
      />
    </>
  );
};

export default LandingPage;
