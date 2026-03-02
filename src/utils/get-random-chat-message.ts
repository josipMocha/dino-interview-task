const randomMessages = [
	'Hello!',
	"How's your day going?",
	"I'm doing well, thanks!",
	"What's new with you?",
	'I love hiking in the mountains. The fresh air and scenic views are amazing!',
	'Do you have any plans for the weekend?',
	"Let's grab a coffee sometime.",
	"I recently finished reading a fascinating book called 'Sapiens.'",
	"I can't believe it's already September. Time flies!",
	"What's your favorite type of cuisine?",
	"I'm looking forward to the party tonight. It's going to be a blast!",
	"Europe, here I come! Months of planning for a summer adventure! I've mapped out an incredible itinerary, filled with historic landmarks, breathtaking landscapes, and of course, lots of delicious food to try along the way.",
	"Mozart's Symphony No. 40 is a masterpiece. Pure genius! The way the melodies flow and intertwine is simply enchanting. It's a piece of music that never fails to captivate my soul.",
	"I'm a software developer, navigating through lines of code. It's a world of logic and creativity, where I get to build digital wonders and solve complex puzzles every day. It's challenging, but it's also incredibly rewarding.",
	"The park beckons with its lush greenery. Let's take a leisurely stroll. The sound of rustling leaves and the scent of blooming flowers create a tranquil atmosphere that's perfect for a relaxing walk and a heart-to-heart conversation.",
	'Vacation dreams have me daydreaming. Bali, Maldives, or Santorini? The idea of white sandy beaches, crystal-clear waters, and exotic adventures fills my thoughts with wanderlust.',
	'Science fiction novels are my escape to other worlds. The imagination of the authors takes me on incredible journeys through time and space, where anything is possible. Do you enjoy reading sci-fi too?',
	"Meet Max, my furry companion. He's the king of cuddles. Max is not just a pet; he's a loyal friend who brightens my day with his boundless energy and unconditional love.",
	"The weather report predicts sunny skies and a gentle breeze. It's the perfect weather to spend time outdoors, whether it's going for a hike, having a picnic, or simply basking in the warmth of the sun.",
	"Cooking is a passion. Experimenting with recipes is my hobby. There's something therapeutic about creating dishes from scratch and seeing the joy it brings to others when they savor the flavors.",
	"Concerts bring music to life. Coldplay's performance was magical! The energy of the crowd, the mesmerizing stage effects, and the soulful music created an unforgettable night that still gives me chills.",
	'Chocolate cravings are a daily struggle. Dark, milk, or white? The struggle is real when it comes to choosing the perfect chocolate treat. Do you have a favorite type of chocolate?',
];

export function getRandomChatMessage() {
	return randomMessages[Math.floor(Math.random() * randomMessages.length)];
}
