import React, { useState, useMemo, useEffect } from 'react';
import { Screen, Pet } from './types/types';
import { PETS as STATIC_PETS, MESSAGES } from '../data';
import { supabase } from './lib/supabaseClient';

// --- ICONS ---
const Icon = ({ name, className = "", filled = false }: { name: string; className?: string; filled?: boolean }) => (
  <span className={`material-symbols-outlined ${filled ? 'filled' : ''} ${className}`}>
    {name}
  </span>
);

// --- COMPONENT: BOTTOM NAV ---
const BottomNav = ({ activeTab, onTabChange }: { activeTab: Screen, onTabChange: (tab: Screen) => void }) => {
  const NavItem = ({ screen, icon, label }: { screen: Screen; icon: string; label: string }) => {
    const isActive = activeTab === screen;
    const colorClass = isActive ? "text-primary" : "text-gray-400 dark:text-gray-500";

    return (
      <button
        onClick={() => onTabChange(screen)}
        className={`flex flex-col items-center gap-1 ${colorClass}`}
      >
        <Icon name={icon} filled={isActive} className={isActive ? "text-[26px]" : "text-[26px]"} />
        <span className="text-[10px] font-bold">{label}</span>
        {isActive && screen === 'MESSAGES' && <div className="size-1.5 bg-primary rounded-full mt-0.5"></div>}
      </button>
    );
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 max-w-[480px] mx-auto bg-white/90 dark:bg-[#121c15]/90 backdrop-blur-xl border-t border-gray-100 dark:border-white/10 px-6 py-2 pb-8 flex justify-between items-center">
      <NavItem screen="HOME" icon="home" label="Home" />
      <NavItem screen="FAVORITES" icon="favorite" label="Favorites" />

      {/* Floating Add Button style if needed, but per design it's standard nav */}
      {/* <div className="relative -top-6">
        <button className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/40 border-4 border-white dark:border-background-dark">
          <Icon name="add" className="text-3xl" />
        </button>
      </div> */}

      <NavItem screen="MESSAGES" icon="chat_bubble" label="Messages" />
      <NavItem screen="PROFILE" icon="person" label="Profile" />
    </nav>
  );
};

// --- SCREEN: ONBOARDING ---
const OnboardingScreen = ({ onFinish }: { onFinish: () => void }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-white dark:bg-background-dark">
      {/* Status Bar Fake */}
      <div className="flex justify-between items-center px-8 pt-4 pb-2 w-full text-sm font-semibold dark:text-white">
        <span>9:41</span>
        <div className="flex gap-1.5 items-center">
          <Icon name="signal_cellular_4_bar" className="text-base" />
          <Icon name="wifi" className="text-base" />
          <Icon name="battery_full" className="text-base rotate-90" />
        </div>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center px-6">
        {/* Background Blobs */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-64 bg-accent-blue/60 dark:bg-blue-900/20 rounded-full blur-3xl absolute -top-10 -left-10"></div>
          <div className="w-64 h-64 bg-accent-yellow/60 dark:bg-yellow-900/20 rounded-full blur-3xl absolute top-40 -right-10"></div>
        </div>

        <div className="relative w-full aspect-[4/5] z-10 mb-8">
          <div
            className="w-full h-full bg-center bg-no-repeat bg-cover rounded-3xl shadow-2xl border-4 border-white dark:border-gray-800"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBGHfcTo2VVburlOzy2Gaz9PGPGDQF5S36jyYOW9b1IZDQ9BpLaD9vonaPSVGrLyyt3BJD4QpEqfqIPObwj6njg45WReehNhaOvdy8U9TizyF23dhfClHKH9Ua_G69VKYHQPPkqxtH7eYereuRYoz3GZklWhcvdBDhCeeoe4IfYBfyi8OaNTY-tCXYU7whY6Y4ZEB9GEXqweoVVrQe_oIeXmm4zMybdp9ldQ8t962N1Bq4r3cLnh3tNP1oTFmbTSmkvLFg0wsZjm0w")' }}
          ></div>
          {/* Badge */}
          <div className="absolute -bottom-4 -right-2 bg-white dark:bg-gray-800 p-3 rounded-2xl shadow-lg flex items-center gap-2 border border-gray-100 dark:border-gray-700">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
              <Icon name="favorite" className="text-primary" filled />
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">New Friends</p>
              <p className="text-sm font-bold text-gray-900 dark:text-white">120+ Near You</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 px-2 pt-4 pb-8 flex flex-col items-center text-center">
          <h1 className="text-[#111813] dark:text-white tracking-tight text-3xl font-extrabold leading-tight mb-4">
            Find Your Furry <span className="text-primary">Soulmate</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-base font-medium leading-relaxed max-w-[280px]">
            Connecting you with lovable shelter pets waiting for their forever homes.
          </p>

          <div className="flex w-full flex-row items-center justify-center gap-2.5 mt-8 mb-8">
            <div className="h-1.5 w-6 rounded-full bg-primary"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-gray-200 dark:bg-gray-700"></div>
          </div>

          <div className="flex flex-col w-full gap-4">
            <button onClick={onFinish} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary text-[#111813] text-lg font-bold leading-normal tracking-wide shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-transform">
              <span className="truncate">Get Started</span>
            </button>
            <button className="flex w-full cursor-pointer items-center justify-center h-10 text-gray-500 dark:text-gray-400 text-sm font-semibold tracking-wide hover:text-primary transition-colors">
              <span>Already have an account? <span className="text-primary font-bold">Log In</span></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- SCREEN: HOME ---
const HomeScreen = ({ onPetClick, pets }: { onPetClick: (id: string) => void; pets: Pet[] }) => {
  const [activeFilter, setActiveFilter] = useState<'Dog' | 'Cat'>('Dog');

  // Filter pets based on the selected type
  const filteredPets = useMemo(() => pets.filter(p => p.type === activeFilter), [pets, activeFilter]);
  const featuredPet = filteredPets[0];
  const nearPets = filteredPets.slice(1);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24">
      <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-20 border-b border-black/5 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBp73xfzKC0HA0iiV2SFbMyhWevmluGm9GIQhnp5sF0s0rQ8iJMK4n8Uf0V8ycTWRC5HyyVSIQaKoRUzXWIoxA5RgzasFB-zLFgtehaGIPc865RY5HoUN7B1jrJzMzmJCdMlgs-alkTBlX_weGZWPQvIQaRsRc9wUfpxfBo90rhvw9EwSmzGB7HdoMuRufkPogc6j98Fb2SG29ZXPazH-wSohLOMXSKkzokQ9_iOw1lPQ1xLCS90_n8aNRF0d0sgT4CibL3a-KtUmU")' }}></div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#61896f] dark:text-primary/70">Welcome back</p>
            <h2 className="text-[#111813] dark:text-white text-lg font-extrabold leading-tight tracking-tight">Hi, Alex! 👋</h2>
          </div>
        </div>
        <button className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm">
          <Icon name="notifications" className="text-zinc-600 dark:text-zinc-300" />
        </button>
      </header>

      <div className="px-4 py-4 space-y-4">
        <h1 className="text-2xl font-extrabold tracking-tight text-[#111813] dark:text-white leading-tight">Find your new<br />best friend</h1>
        <label className="flex flex-col w-full">
          <div className="flex w-full items-stretch rounded-xl h-12 shadow-sm overflow-hidden">
            <div className="text-[#61896f] flex bg-white dark:bg-zinc-800 items-center justify-center pl-4">
              <Icon name="search" />
            </div>
            <input className="flex w-full border-none bg-white dark:bg-zinc-800 text-[#111813] dark:text-white focus:ring-0 placeholder:text-[#61896f]/60 px-3 text-sm font-medium outline-none" placeholder="Search for a breed or personality" />
            <div className="text-[#61896f] flex bg-white dark:bg-zinc-800 items-center justify-center pr-4">
              <Icon name="tune" className="text-xl" />
            </div>
          </div>
        </label>
      </div>

      <div className="flex gap-3 px-4 pb-4 overflow-x-auto hide-scrollbar">
        <button
          onClick={() => setActiveFilter('Dog')}
          className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl px-4 transition-all ${activeFilter === 'Dog' ? 'bg-primary shadow-md shadow-primary/20' : 'bg-white dark:bg-zinc-800 shadow-sm'}`}
        >
          <Icon name="pets" className={`${activeFilter === 'Dog' ? 'text-zinc-900' : 'text-zinc-500 dark:text-zinc-400'} text-[20px] font-bold`} />
          <p className={`${activeFilter === 'Dog' ? 'text-zinc-900' : 'text-zinc-500 dark:text-zinc-400'} text-sm font-bold`}>Dogs</p>
        </button>
        <button
          onClick={() => setActiveFilter('Cat')}
          className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl px-4 transition-all ${activeFilter === 'Cat' ? 'bg-primary shadow-md shadow-primary/20' : 'bg-white dark:bg-zinc-800 shadow-sm'}`}
        >
          <Icon name="pets" className={`${activeFilter === 'Cat' ? 'text-zinc-900' : 'text-zinc-500 dark:text-zinc-400'} text-[20px]`} />
          <p className={`${activeFilter === 'Cat' ? 'text-zinc-900' : 'text-zinc-500 dark:text-zinc-400'} text-sm font-semibold`}>Cats</p>
        </button>
      </div>

      {featuredPet && (
        <div className="px-4 pb-6">
          <div
            onClick={() => onPetClick(featuredPet.id)}
            className="relative overflow-hidden rounded-2xl aspect-[16/9] shadow-lg group cursor-pointer"
          >
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 60%), url(${featuredPet.images[0]})` }}></div>
            {featuredPet.isNew && (
              <div className="absolute top-3 left-3 bg-primary/90 text-zinc-900 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded">New Arrival</div>
            )}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h3 className="text-xl font-bold">{featuredPet.name}</h3>
              <p className="text-sm font-medium opacity-90">{featuredPet.breed} • {featuredPet.age} • {featuredPet.distance}</p>
            </div>
          </div>
        </div>
      )}

      <div className="px-4">
        <h3 className="text-lg font-bold mb-4 flex justify-between items-center text-text-main dark:text-white">
          <span>Near you</span>
          <span className="text-primary text-xs font-bold uppercase tracking-wider">See All</span>
        </h3>
        {nearPets.length > 0 ? (
          <div className="columns-2 gap-3 space-y-3">
            {nearPets.map(pet => (
              <div key={pet.id} onClick={() => onPetClick(pet.id)} className="break-inside-avoid bg-white dark:bg-zinc-800 rounded-xl overflow-hidden shadow-sm flex flex-col cursor-pointer hover:shadow-md transition-shadow">
                <div className="relative aspect-[4/5] bg-cover bg-center" style={{ backgroundImage: `url(${pet.images[0]})` }}>
                  <button className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white">
                    <Icon name="favorite" className="text-[18px]" />
                  </button>
                </div>
                <div className="p-3">
                  <h4 className="font-bold text-[#111813] dark:text-white">{pet.name}</h4>
                  <p className="text-[11px] text-[#61896f] dark:text-zinc-400 font-medium leading-tight">{pet.breed} • {pet.age}<br />{pet.distance}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center text-gray-500">
            <p>No pets found nearby.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- SCREEN: PET DETAILS ---
const PetDetailsScreen = ({ petId, pets, onBack, onAdopt }: { petId: string; pets: Pet[]; onBack: () => void; onAdopt: () => void }) => {
  const pet = pets.find(p => p.id === petId) || pets[0];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-slate-900 dark:text-slate-100 pb-32">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 px-4 py-3 max-w-[480px] mx-auto flex justify-between items-center">
        <button onClick={onBack} className="flex items-center justify-center size-10 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md shadow-sm">
          <Icon name="arrow_back_ios_new" className="text-slate-900 dark:text-white text-sm" />
        </button>
        <div className="flex gap-2">
          <button className="flex items-center justify-center size-10 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md shadow-sm">
            <Icon name="share" className="text-slate-900 dark:text-white text-sm" />
          </button>
          <button className="flex items-center justify-center size-10 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md shadow-sm">
            <Icon name="favorite" className="text-pink-500 text-sm" filled />
          </button>
        </div>
      </div>

      {/* Image Carousel */}
      <div className="relative w-full overflow-hidden">
        <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar">
          {pet.images.concat(pet.images).map((img, i) => ( // Duplicate for demo length if needed
            <div key={i} className="snap-center shrink-0 w-full aspect-[4/5] bg-slate-200">
              <img src={img} className="w-full h-full object-cover" alt={pet.name} />
            </div>
          ))}
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-md">
          <div className="size-2 rounded-full bg-primary"></div>
          <div className="size-2 rounded-full bg-white/50"></div>
          <div className="size-2 rounded-full bg-white/50"></div>
        </div>
      </div>

      {/* Info */}
      <div className="px-6 -mt-8 relative z-10 bg-white dark:bg-background-dark rounded-t-3xl pt-8">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">{pet.name}, {pet.age}</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1 mt-1">
              <Icon name="location_on" className="text-sm" />
              {pet.location} • {pet.distance}
            </p>
          </div>
          <div className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg font-bold text-sm">
            {pet.gender}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 my-6">
          <div className="bg-background-light dark:bg-slate-800/50 p-3 rounded-xl text-center border border-slate-100 dark:border-slate-800">
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mb-1">Breed</p>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">{pet.breed}</p>
          </div>
          <div className="bg-background-light dark:bg-slate-800/50 p-3 rounded-xl text-center border border-slate-100 dark:border-slate-800">
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mb-1">Weight</p>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{pet.weight}</p>
          </div>
          <div className="bg-background-light dark:bg-slate-800/50 p-3 rounded-xl text-center border border-slate-100 dark:border-slate-800">
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mb-1">Color</p>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{pet.color}</p>
          </div>
        </div>

        <section className="mb-8">
          <h3 className="text-lg font-bold mb-3 text-slate-900 dark:text-white">Personality & Health</h3>
          <div className="flex flex-wrap gap-2">
            {pet.tags.map((tag, i) => (
              <span key={i} className="px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-semibold flex items-center gap-1.5">
                <Icon name={tag.icon} className="text-sm" /> {tag.label}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-lg font-bold mb-3 text-slate-900 dark:text-white">About Me</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
            {pet.description}
          </p>
          <button className="text-primary font-bold text-sm mt-2 flex items-center gap-1">
            Read more <Icon name="keyboard_arrow_down" className="text-sm" />
          </button>
        </section>

        <section className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Shelter Location</h3>
            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">Open Now</span>
          </div>
          <div className="w-full h-40 rounded-2xl overflow-hidden mb-3 bg-slate-100 dark:bg-slate-800">
            <img src={pet.shelter.mapImage || "https://placehold.co/600x400"} className="w-full h-full object-cover grayscale opacity-80" alt="Map" />
          </div>
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <Icon name="home_health" className="text-slate-500" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{pet.shelter.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{pet.shelter.address}</p>
            </div>
          </div>
        </section>
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-background-dark border-t border-slate-100 dark:border-slate-800 px-6 pt-4 pb-8 z-50 max-w-[480px] mx-auto">
        <div className="flex items-center gap-4">
          <button className="size-14 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            <Icon name="chat_bubble" />
          </button>
          <button onClick={onAdopt} className="flex-1 h-14 bg-primary hover:bg-primary-hover text-slate-900 font-extrabold rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-colors">
            Adopt {pet.name} Now
          </button>
        </div>
      </div>
    </div>
  );
};

// --- SCREEN: APPLICATION ---
const ApplicationScreen = ({ onBack, onFinish }: { onBack: () => void; onFinish: () => void }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-white dark:bg-background-dark overflow-x-hidden pb-24">
      {/* App Bar */}
      <div className="flex items-center bg-white dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <div onClick={onBack} className="text-[#111813] dark:text-white flex size-12 shrink-0 items-center cursor-pointer">
          <Icon name="arrow_back_ios" />
        </div>
        <h2 className="text-[#111813] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Adoption Application</h2>
        <div className="flex w-12 items-center justify-end">
          <p onClick={onBack} className="text-gray-500 dark:text-gray-400 text-sm font-bold leading-normal tracking-[0.015em] shrink-0 cursor-pointer">Cancel</p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex flex-col gap-3 p-4">
        <div className="flex gap-6 justify-between items-center">
          <p className="text-[#111813] dark:text-white text-base font-semibold leading-normal">Home & Experience</p>
          <p className="text-[#111813] dark:text-white text-sm font-medium leading-normal">Step 2 of 4</p>
        </div>
        <div className="rounded-full bg-[#dbe6df] dark:bg-gray-700 h-2 overflow-hidden">
          <div className="h-full rounded-full bg-primary" style={{ width: '50%' }}></div>
        </div>
      </div>

      <div className="px-4 pt-5">
        <h1 className="text-[#111813] dark:text-white tracking-tight text-2xl font-bold leading-tight">Tell us about your home</h1>
        <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal mt-2">Help us ensure the pet is a good fit for your living situation and lifestyle.</p>
      </div>

      <div className="flex flex-col gap-6 p-4 mt-4">
        <div className="flex flex-col gap-3">
          <h3 className="text-[#111813] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Home Environment</h3>
          <div className="grid grid-cols-2 gap-4">
            <label className="relative flex flex-col items-center justify-center p-4 border-2 border-primary bg-primary/10 rounded-xl cursor-pointer">
              <input type="radio" name="home_type" defaultChecked className="hidden" />
              <Icon name="apartment" className="text-3xl text-[#111813] dark:text-white mb-2" />
              <span className="text-[#111813] dark:text-white font-semibold">Apartment</span>
              <div className="absolute top-2 right-2 h-5 w-5 bg-primary rounded-full flex items-center justify-center">
                <Icon name="check" className="text-white text-[14px]" />
              </div>
            </label>
            <label className="relative flex flex-col items-center justify-center p-4 border-2 border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 rounded-xl cursor-pointer hover:border-primary/50">
              <input type="radio" name="home_type" className="hidden" />
              <Icon name="home" className="text-3xl text-gray-400 mb-2" />
              <span className="text-gray-600 dark:text-gray-400 font-semibold">House</span>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-[#111813] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Experience with Pets</label>
          <select className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl p-4 text-[#111813] dark:text-white focus:ring-2 focus:ring-primary outline-none">
            <option value="none">No previous experience</option>
            <option value="some">Have owned 1-2 pets</option>
            <option value="expert">Experienced pet owner (3+)</option>
            <option value="volunteer">Shelter volunteer / Professional</option>
          </select>
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-[#111813] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Why do you want to adopt?</label>
          <div className="relative">
            <textarea className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl p-4 text-[#111813] dark:text-white focus:ring-2 focus:ring-primary placeholder:text-gray-400 outline-none resize-none" rows={4} placeholder="Tell us about your motivation..."></textarea>
            <div className="absolute bottom-3 right-3 text-xs text-gray-400">0 / 500</div>
          </div>
        </div>

        <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl p-4 flex gap-4 items-start">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Icon name="info" className="text-primary" />
          </div>
          <div>
            <h4 className="text-[#111813] dark:text-white font-semibold text-sm">Reviewing Policy</h4>
            <p className="text-gray-600 dark:text-gray-400 text-xs mt-1 leading-relaxed">Our team reviews applications within 48 hours. Providing detailed answers helps us speed up the process.</p>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 flex gap-4 max-w-[480px] mx-auto z-50">
        <button onClick={onBack} className="flex-1 h-14 rounded-xl border border-gray-200 dark:border-gray-700 text-[#111813] dark:text-white font-bold text-base transition-colors hover:bg-gray-50 dark:hover:bg-gray-900">
          Back
        </button>
        <button onClick={onFinish} className="flex-[2] h-14 rounded-xl bg-primary text-background-dark font-bold text-base shadow-lg shadow-primary/20 active:scale-95 transition-transform">
          Continue
        </button>
      </div>
    </div>
  );
};

// --- SCREEN: FAVORITES ---
const FavoritesScreen = ({ onPetClick, pets }: { onPetClick: (id: string) => void; pets: Pet[] }) => {
  // Show first 5 pets as favorites for demo
  const favoritePets = pets.slice(0, 5);

  return (
    <div className="relative mx-auto w-full min-h-screen flex flex-col bg-white dark:bg-background-dark pb-24">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 pt-10 pb-4">
        <div className="flex items-center justify-between mb-4">
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
            <Icon name="arrow_back_ios_new" className="text-xl" />
          </button>
          <h1 className="text-xl font-bold tracking-tight dark:text-white">My Favorite Pets</h1>
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
            <Icon name="more_horiz" className="text-xl" />
          </button>
        </div>
        {/* Tab Filter */}
        <div className="flex gap-4 border-b border-gray-100 dark:border-white/10 overflow-x-auto hide-scrollbar">
          <button className="pb-3 px-1 border-b-2 border-primary text-sm font-bold whitespace-nowrap text-text-main dark:text-white">All (12)</button>
          <button className="pb-3 px-1 border-b-2 border-transparent text-gray-400 dark:text-gray-500 text-sm font-medium whitespace-nowrap">Available</button>
          <button className="pb-3 px-1 border-b-2 border-transparent text-gray-400 dark:text-gray-500 text-sm font-medium whitespace-nowrap">In Process</button>
          <button className="pb-3 px-1 border-b-2 border-transparent text-gray-400 dark:text-gray-500 text-sm font-medium whitespace-nowrap">Adopted</button>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 space-y-4">
        {favoritePets.map(pet => (
          <div key={pet.id} onClick={() => onPetClick(pet.id)} className="group relative flex items-center gap-4 bg-white dark:bg-white/5 p-3 rounded-xl border border-gray-100 dark:border-white/10 transition-all hover:shadow-md cursor-pointer">
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-lg bg-center bg-cover" style={{ backgroundImage: `url(${pet.images[0]})` }}></div>
              <div className="absolute -top-1 -right-1 bg-primary text-white p-1 rounded-full border-2 border-white dark:border-background-dark">
                <Icon name="favorite" className="text-xs" filled />
              </div>
            </div>
            <div className={`flex-1 min-w-0 ${pet.status === 'Adopted' ? 'opacity-60' : ''}`}>
              <div className="flex justify-between items-start">
                <h3 className="text-base font-bold truncate dark:text-white">{pet.name}</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${pet.status === 'Available' ? 'bg-primary/20 text-primary' :
                  pet.status === 'In Process' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' :
                    'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300'
                  }`}>{pet.status}</span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">{pet.breed} • {pet.age}</p>
              <div className="flex items-center text-gray-400 dark:text-gray-500 text-xs">
                <Icon name="location_on" className="text-sm mr-1" />
                <span>{pet.location} ({pet.distance})</span>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center pl-2">
              <Icon name="chevron_right" className="text-gray-300 dark:text-gray-600" />
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

// --- SCREEN: MESSAGES ---
const MessagesScreen = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white dark:bg-[#121c15] overflow-x-hidden pb-24">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#121c15]/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between px-4 pt-6 pb-2">
          <button className="p-2 -ml-2 text-primary"><Icon name="edit_square" className="text-[28px]" /></button>
          <h1 className="text-lg font-bold tracking-tight dark:text-white">Messages</h1>
          <button className="p-2 -mr-2 text-primary"><Icon name="tune" className="text-[28px]" /></button>
        </div>
        <div className="px-4 py-3">
          <div className="relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
              <Icon name="search" className="text-[20px]" />
            </div>
            <input className="w-full bg-slate-100 dark:bg-slate-800/50 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-slate-500 outline-none dark:text-white" placeholder="Search shelters or pets" type="text" />
          </div>
        </div>
        <div className="px-4 pb-2">
          <div className="flex gap-6 border-b border-slate-100 dark:border-slate-800">
            <button className="pb-2 text-sm font-bold border-b-2 border-primary text-slate-900 dark:text-white">All</button>
            <button className="pb-2 text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors">Unread</button>
            <button className="pb-2 text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors">Archived</button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        {MESSAGES.map((msg, i) => (
          <div key={msg.id} className={`flex items-center gap-4 px-4 py-4 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer transition-colors relative ${i > 0 ? 'border-t border-slate-50 dark:border-slate-800/50' : ''}`}>
            {msg.unread && <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-full"></div>}
            <div className="relative shrink-0">
              <div className="size-14 rounded-full bg-cover bg-center ring-2 ring-white dark:ring-slate-900" style={{ backgroundImage: `url(${msg.avatar})` }}></div>
              {i === 0 && (
                <div className="absolute -bottom-1 -right-1 size-6 rounded-full bg-primary flex items-center justify-center border-2 border-white dark:border-slate-900 shadow-sm">
                  <Icon name="pets" className="text-[14px] text-white" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-0.5">
                <h3 className={`font-bold text-slate-900 dark:text-white truncate ${msg.sender === 'Humane Society Central' ? 'text-slate-400 dark:text-slate-500' : ''}`}>{msg.sender}</h3>
                <span className="text-[11px] font-semibold text-primary uppercase">{msg.time}</span>
              </div>
              {msg.petContext && (
                <p className={`text-sm font-bold truncate ${msg.isReply ? 'italic font-semibold text-slate-600 dark:text-slate-300' : 'text-slate-800 dark:text-slate-200'} ${msg.sender === 'Humane Society Central' ? 'text-slate-400 dark:text-slate-600' : ''}`}>
                  {msg.petContext}
                </p>
              )}
              <p className={`text-sm truncate leading-snug ${msg.sender === 'Humane Society Central' ? 'text-slate-400 dark:text-slate-500' : 'text-slate-500 dark:text-slate-400'}`}>{msg.content}</p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

// --- SCREEN: PROFILE ---
const ProfileScreen = ({ onLogout }: { onLogout: () => void }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden pb-24">
      <div className="sticky top-0 z-50 flex items-center bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between border-b border-slate-100 dark:border-slate-800">
        <div className="text-slate-900 dark:text-white flex size-12 shrink-0 items-center">
          <Icon name="arrow_back_ios" className="text-2xl" />
        </div>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">My Profile</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-transparent text-slate-900 dark:text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
            <Icon name="settings" className="text-2xl" />
          </button>
        </div>
      </div>

      <div className="flex p-6">
        <div className="flex w-full flex-col gap-4 items-center">
          <div className="flex gap-4 flex-col items-center">
            <div className="relative">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32 border-4 border-primary shadow-lg" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBp73xfzKC0HA0iiV2SFbMyhWevmluGm9GIQhnp5sF0s0rQ8iJMK4n8Uf0V8ycTWRC5HyyVSIQaKoRUzXWIoxA5RgzasFB-zLFgtehaGIPc865RY5HoUN7B1jrJzMzmJCdMlgs-alkTBlX_weGZWPQvIQaRsRc9wUfpxfBo90rhvw9EwSmzGB7HdoMuRufkPogc6j98Fb2SG29ZXPazH-wSohLOMXSKkzokQ9_iOw1lPQ1xLCS90_n8aNRF0d0sgT4CibL3a-KtUmU")' }}></div>
              <div className="absolute bottom-1 right-1 bg-primary text-white p-1.5 rounded-full border-4 border-white dark:border-background-dark">
                <Icon name="edit" className="text-sm block" />
              </div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-slate-900 dark:text-white text-[24px] font-bold leading-tight tracking-[-0.015em] text-center">Alex Doe</p>
              <div className="flex items-center gap-1 mt-1">
                <Icon name="location_on" className="text-primary text-sm" />
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal text-center">Austin, TX</p>
              </div>
              <p className="text-slate-400 dark:text-slate-500 text-xs font-normal leading-normal text-center mt-1">Member since April 2023</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4">
        <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-3 pt-2">My Activity</h3>
        <div className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4 px-4 min-h-[72px] py-2 justify-between border-b border-slate-100 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50">
            <div className="flex items-center gap-4">
              <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-12">
                <Icon name="assignment_ind" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-slate-900 dark:text-white text-base font-semibold leading-normal">My Applications</p>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">2 active adoptions</p>
              </div>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              <div className="bg-primary px-2 py-0.5 rounded-full">
                <p className="text-white text-[10px] font-bold">NEW</p>
              </div>
              <Icon name="chevron_right" className="text-slate-300 text-xl" />
            </div>
          </div>
          <div className="flex items-center gap-4 px-4 min-h-[72px] py-2 justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50">
            <div className="flex items-center gap-4">
              <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-12">
                <Icon name="favorite" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-slate-900 dark:text-white text-base font-semibold leading-normal">Favorites</p>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">12 pets saved</p>
              </div>
            </div>
            <Icon name="chevron_right" className="text-slate-300 text-xl" />
          </div>
        </div>
      </div>

      <div className="px-4 mt-6">
        <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-3 pt-2">Account</h3>
        <div className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4 px-4 min-h-[64px] py-2 justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50">
            <div className="flex items-center gap-4">
              <Icon name="notifications" className="text-slate-400" />
              <p className="text-slate-900 dark:text-white text-base font-medium">Notifications</p>
            </div>
            <Icon name="chevron_right" className="text-slate-300 text-xl" />
          </div>
        </div>
      </div>

      <div className="px-4 mt-10 mb-10 space-y-4">
        <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 bg-white dark:bg-slate-900 text-red-500 border border-slate-100 dark:border-slate-800 rounded-xl h-14 font-bold tracking-tight shadow-sm active:scale-95 transition-transform hover:bg-red-50">
          <Icon name="logout" />
          Logout
        </button>
        <p className="text-center text-slate-400 text-xs font-medium">PetConnect Version 2.4.1 (Build 108)</p>
      </div>
    </div>
  );
};

// --- APP ---
const App = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('ONBOARDING');
  const [previousScreen, setPreviousScreen] = useState<Screen | null>(null);
  const [activeTab, setActiveTab] = useState<Screen>('HOME');
  const [selectedPetId, setSelectedPetId] = useState<string>('');
  const [pets, setPets] = useState<Pet[]>(STATIC_PETS);
  const [loading, setLoading] = useState(true);

  // Fetch pets from database on mount
  useEffect(() => {
    const fetchPets = async () => {
      try {
        const { data, error } = await supabase
          .from('pets')
          .select(`
            *,
            shelters (
              name,
              address,
              map_image
            )
          `)
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error fetching pets:', error);
          setPets(STATIC_PETS);
        } else if (data && data.length > 0) {
          // Transform database data to Pet type
          const transformedPets: Pet[] = data.map((p: any) => ({
            id: p.id,
            type: p.type,
            name: p.name,
            breed: p.breed,
            age: p.age,
            distance: p.distance || '',
            location: p.location,
            gender: p.gender,
            weight: p.weight || '',
            color: p.color || '',
            images: p.images || [],
            description: p.description || '',
            tags: p.tags || [],
            shelter: {
              name: p.shelters?.name || p.location,
              address: p.shelters?.address || '',
              mapImage: p.shelters?.map_image || '',
            },
            status: p.status,
            isNew: p.is_new,
          }));
          setPets(transformedPets);
          console.log('✅ Loaded', transformedPets.length, 'pets from database');
        } else {
          console.log('No pets in database, using static data');
          setPets(STATIC_PETS);
        }
      } catch (err) {
        console.error('Error:', err);
        setPets(STATIC_PETS);
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  const handlePetClick = (id: string) => {
    setSelectedPetId(id);
    setPreviousScreen(currentScreen);
    setCurrentScreen('DETAILS');
  };

  const handleTabChange = (tab: Screen) => {
    setActiveTab(tab);
    setCurrentScreen(tab);
  };

  const handleAdopt = () => {
    setPreviousScreen('DETAILS');
    setCurrentScreen('APPLICATION');
  };

  const handleBack = () => {
    if (currentScreen === 'DETAILS') {
      setCurrentScreen(previousScreen === 'HOME' || previousScreen === 'FAVORITES' ? previousScreen : 'HOME');
    } else if (currentScreen === 'APPLICATION') {
      setCurrentScreen('DETAILS');
    } else {
      setCurrentScreen('HOME');
    }
  };

  // Screen Rendering Logic
  const renderScreen = () => {
    switch (currentScreen) {
      case 'ONBOARDING':
        return <OnboardingScreen onFinish={() => { setCurrentScreen('HOME'); setActiveTab('HOME'); }} />;
      case 'HOME':
        return <HomeScreen onPetClick={handlePetClick} pets={pets} />;
      case 'DETAILS':
        return <PetDetailsScreen petId={selectedPetId} pets={pets} onBack={handleBack} onAdopt={handleAdopt} />;
      case 'APPLICATION':
        return <ApplicationScreen onBack={handleBack} onFinish={() => { setCurrentScreen('HOME'); setActiveTab('HOME'); }} />;
      case 'FAVORITES':
        return <FavoritesScreen onPetClick={handlePetClick} pets={pets} />;
      case 'MESSAGES':
        return <MessagesScreen />;
      case 'PROFILE':
        return <ProfileScreen onLogout={() => setCurrentScreen('ONBOARDING')} />;
      default:
        return <HomeScreen onPetClick={handlePetClick} pets={pets} />;
    }
  };

  const showBottomNav = ['HOME', 'FAVORITES', 'MESSAGES', 'PROFILE'].includes(currentScreen);

  return (
    <div className="mx-auto max-w-[480px] min-h-screen bg-white shadow-2xl overflow-hidden font-sans">
      {renderScreen()}
      {showBottomNav && <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />}
    </div>
  );
};

export default App;
