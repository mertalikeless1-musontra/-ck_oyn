import React from 'react';

const EnchantedForestArt: React.FC = () => (
  <g stroke="black" strokeWidth="0.5" fill="white" strokeLinejoin="round" strokeLinecap="round">
    {/* Ground and Stream */}
    <path className="colorable" d="M 0 80 C 20 75, 40 85, 60 80 S 80 75, 100 80 V 100 H 0 Z" /> {/* Ground */}
    <path className="colorable" d="M 50 82 C 60 85, 75 80, 85 85 S 100 95, 100 95 V 80 H 50 Z" /> {/* Stream */}
    <path d="M 55 88 A 5 2 0 0 1 65 88" strokeWidth="0.3" fill="none" />
    <path d="M 70 92 A 5 2 0 0 0 80 92" strokeWidth="0.3" fill="none" />
    <path d="M 85 86 A 5 2 0 0 1 95 86" strokeWidth="0.3" fill="none" />

    {/* Trees */}
    <path className="colorable" d="M 10 90 Q 12 50, 15 20 L 20 20 Q 22 50, 25 90 Z" /> {/* Tree Trunk 1 */}
    <path className="colorable" d="M 15 20 C 0 30, 5 10, 20 5 C 35 10, 40 30, 20 20 Z" /> {/* Tree Leaves 1 */}
    <path className="colorable" d="M 70 95 Q 72 60, 75 30 L 80 30 Q 82 60, 85 95 Z" /> {/* Tree Trunk 2 */}
    <path className="colorable" d="M 75 30 C 60 40, 65 20, 80 15 C 95 20, 100 40, 80 30 Z" /> {/* Tree Leaves 2 */}
    <path d="M 16 80 L 19 80 M 17 70 L 20 70 M 16 60 L 19 60" strokeWidth="0.3" fill="none" />
    <path d="M 76 85 L 79 85 M 77 75 L 80 75 M 76 65 L 79 65" strokeWidth="0.3" fill="none" />


    {/* Fox */}
    <path className="colorable" d="M 40 70 C 30 75, 30 60, 42 55 C 50 52, 55 60, 55 65 L 60 75 C 55 85, 45 85, 40 70 Z" /> {/* Fox body */}
    <path className="colorable" d="M 42 55 C 38 50, 45 45, 48 50" /> {/* Fox head */}
    <path className="colorable" d="M 40 54 L 38 50 L 41 53" /> {/* Ear 1 */}
    <path className="colorable" d="M 46 52 L 49 48 L 48 51" /> {/* Ear 2 */}
    <path className="colorable" d="M 60 75 C 68 70, 70 80, 62 82 Z" /> {/* Fox tail */}
    <path fill="white" d="M 62 82 C 65 80, 68 83, 65 85 L 62 82 Z" className="colorable" /> {/* Tail tip */}
    <circle cx="43" cy="52" r="0.5" fill="black" />
    <circle cx="47" cy="51" r="0.5" fill="black" />
    <path d="M 45 54 A 1 1 0 0 0 46 54" strokeWidth="0.3"/>

    {/* Fairy */}
    <path className="colorable" d="M 80 50 C 78 55, 82 55, 80 60 C 78 65, 82 65, 80 70" /> {/* Fairy Body */}
    <circle className="colorable" cx="80" cy="48" r="3" /> {/* Fairy Head */}
    <path className="colorable" d="M 78 55 C 70 50, 70 60, 78 60 Z" /> {/* Wing 1 */}
    <path className="colorable" d="M 82 55 C 90 50, 90 60, 82 60 Z" /> {/* Wing 2 */}
    
    {/* Mushrooms */}
    <path className="colorable" d="M 25 85 L 25 95 L 28 95 L 28 85 Z" />
    <path className="colorable" d="M 23 85 A 5 5 0 0 1 30 85 Z" />
    <circle cx="25" cy="83" r="0.5" className="colorable" fill="white" />
    <circle cx="28" cy="84" r="0.5" className="colorable" fill="white" />
    <path className="colorable" d="M 32 90 L 32 98 L 34 98 L 34 90 Z" />
    <path className="colorable" d="M 30 90 A 4 4 0 0 1 36 90 Z" />

    {/* Flowers */}
    <circle cx="5" cy="95" r="3" className="colorable" />
    <circle cx="5" cy="95" r="1" className="colorable" />
    <circle cx="95" cy="95" r="4" className="colorable" />
    <circle cx="95" cy="95" r="1.5" className="colorable" />
    <path d="M 40 90 C 38 88, 42 88, 40 90 L 40 98" className="colorable"/>
    <path d="M 40 90 C 38 92, 42 92, 40 90" className="colorable"/>
    <path d="M 40 90 C 37 90, 43 90, 40 90" className="colorable"/>
  </g>
);

const DinosaurPlaygroundArt: React.FC = () => (
    <g stroke="black" strokeWidth="0.5" fill="white" strokeLinejoin="round" strokeLinecap="round">
        {/* Background */}
        <path className="colorable" d="M 0 100 L 0 70 C 30 60, 70 80, 100 70 L 100 100 Z" /> {/* Ground */}
        <path className="colorable" d="M 70 75 C 80 50, 90 50, 100 75 Z" /> {/* Volcano */}
        <path className="colorable" d="M 75 55 C 70 50, 80 45, 85 50 C 90 45, 95 50, 90 55" /> {/* Lava */}
        
        {/* Brontosaurus */}
        <path className="colorable" d="M 10 70 C 20 50, 50 50, 60 70 C 65 80, 50 90, 40 90 C 20 90, 5 80, 10 70 Z" /> {/* Body */}
        <path className="colorable" d="M 58 72 C 70 65, 75 50, 65 40 C 60 30, 50 35, 50 45 C 50 50, 55 65, 58 72 Z" /> {/* Neck and Head */}
        <circle cx="52" cy="42" r="1" fill="black" /> {/* Eye */}
        <path d="M 51 44 C 52 45, 54 45, 53 44" fill="none" /> {/* Smile */}
        <path className="colorable" d="M 15 88 L 10 98 L 15 98 Z" /> {/* Back Leg */}
        <path className="colorable" d="M 45 88 L 40 98 L 45 98 Z" /> {/* Front Leg */}
        <path className="colorable" d="M 10 70 C 0 75, -5 85, 5 85 Z" /> {/* Tail */}
        <circle cx="20" cy="70" r="2" className="colorable" />
        <circle cx="35" cy="75" r="3" className="colorable" />
        <circle cx="50" cy="73" r="2.5" className="colorable" />

        {/* Palm Tree */}
        <rect className="colorable" x="25" y="30" width="5" height="45" /> {/* Trunk */}
        <path d="M 26 35 h 3 M 26 45 h 3 M 26 55 h 3 M 26 65 h 3" fill="none" /> {/* Trunk lines */}
        <path className="colorable" d="M 27.5 30 C 10 30, 15 15, 27.5 15 C 40 15, 45 30, 27.5 30 Z" /> {/* Leaves */}
        <path className="colorable" d="M 27.5 30 C 20 40, 10 35, 5 40" fill="none"/>
        <path className="colorable" d="M 27.5 30 C 35 40, 45 35, 50 40" fill="none"/>
        <path className="colorable" d="M 27.5 30 C 20 20, 10 25, 5 20" fill="none"/>
        <path className="colorable" d="M 27.5 30 C 35 20, 45 25, 50 20" fill="none"/>

        {/* Triceratops */}
        <path className="colorable" d="M 70 80 C 65 75, 80 75, 85 80 C 95 85, 80 95, 75 95 C 65 95, 65 85, 70 80 Z"/> {/* Body */}
        <path className="colorable" d="M 85 80 C 90 78, 95 82, 92 88 C 90 92, 85 90, 85 80 Z" /> {/* Head */}
        <path d="M 90 82 L 94 80 M 91 85 L 95 84 M 88 87 L 90 90" fill="none" /> {/* Horns */}
        <circle cx="89" cy="84" r="0.8" fill="black" /> {/* Eye */}
        <path className="colorable" d="M 72 94 L 70 99 L 74 99 Z" /> {/* Leg 1 */}
        <path className="colorable" d="M 82 94 L 80 99 L 84 99 Z" /> {/* Leg 2 */}
        
        {/* Butterfly */}
        <path className="colorable" d="M 95 65 C 90 60, 90 70, 95 68 Z"/> {/* Left Wing */}
        <path className="colorable" d="M 97 65 C 102 60, 102 70, 97 68 Z"/> {/* Right Wing */}
        <path d="M 96 65 L 96 69" /> {/* Body */}
    </g>
);

const FriendlyRobotsArt: React.FC = () => (
    <g stroke="black" strokeWidth="0.5" fill="white" strokeLinejoin="round" strokeLinecap="round">
        {/* Background Workshop */}
        <rect className="colorable" x="0" y="80" width="100" height="20" /> {/* Floor */}
        <rect className="colorable" x="70" y="50" width="25" height="30" /> {/* Workbench */}
        <line x1="70" y1="65" x2="95" y2="65" />
        <rect className="colorable" x="5" y="10" width="60" height="15" /> {/* Shelf */}
        
        {/* Tools on shelf */}
        <path className="colorable" d="M 10 12 L 10 22 L 12 22 L 12 15 L 15 12 Z" /> {/* Wrench */}
        <path className="colorable" d="M 20 12 L 25 18 L 22 20 Z M 21 17 L 24 14" /> {/* Screwdriver */}
        <circle className="colorable" cx="30" cy="18" r="3" />
        <path d="M 30 15 L 30 21 M 27 18 L 33 18" /> {/* Gear */}

        {/* Tall Robot */}
        <rect className="colorable" x="30" y="40" width="20" height="40" /> {/* Body */}
        <rect className="colorable" x="35" y="25" width="10" height="15" /> {/* Neck */}
        <circle className="colorable" cx="40" cy="20" r="8" /> {/* Head */}
        <rect className="colorable" fill="black" x="35" y="18" width="10" height="3" /> {/* Visor */}
        <rect className="colorable" x="20" y="45" width="10" height="25" /> {/* Left Arm */}
        <path className="colorable" d="M 20 70 C 15 70, 15 75, 20 75 Z" /> {/* Left Hand */}
        <rect className="colorable" x="50" y="45" width="10" height="5" /> {/* Right Arm */}
        <path className="colorable" d="M 50 50 C 55 50, 55 55, 60 55 L 60 50 Z" /> {/* Right Hand */}
        <path className="colorable" d="M 60 52 C 58 50, 65 50, 65 55 C 65 60, 58 60, 60 52 Z" /> {/* Wrench in hand */}
        <rect className="colorable" x="32" y="80" width="5" height="10" /> {/* Left Leg */}
        <rect className="colorable" x="43" y="80" width="5" height="10" /> {/* Right Leg */}
        
        {/* Small Robot */}
        <circle className="colorable" cx="75" cy="70" r="10" /> {/* Body */}
        <circle className="colorable" cx="75" cy="65" r="3" /> {/* Eye */}
        <path d="M 73 73 C 75 75, 77 73" fill="none" /> {/* Mouth */}
        <line x1="75" y1="60" x2="75" y2="55" /> {/* Antenna */}
        <circle className="colorable" cx="75" cy="54" r="1" /> {/* Antenna tip */}
        <rect className="colorable" x="60" y="68" width="10" height="4" /> {/* Arm */}
        <path className="colorable" d="M 55 66 L 60 68 L 60 70 L 55 72 Z" /> {/* Hand */}
        <circle className="colorable" cx="53" cy="69" r="3" /> {/* Lightbulb base */}
        <path className="colorable" d="M 53 66 C 48 66, 48 72, 53 72 C 53 69, 58 69, 53 66" /> {/* Lightbulb glass */}
        <path className="colorable" d="M 70 80 A 10 5 0 0 0 80 80" /> {/* Wheel */}

        {/* Blueprint on wall */}
        <rect className="colorable" x="5" y="30" width="20" height="25" />
        <path d="M 8 35 h 14 M 8 40 h 14 M 8 45 h 8 M 10 35 v 15" fill="none" strokeWidth="0.3" />
    </g>
);


export const coloringArtworks = [EnchantedForestArt, DinosaurPlaygroundArt, FriendlyRobotsArt];
