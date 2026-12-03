import bathroomRemodel from "@/assets/bathroom-remodel.webp";
import completedKitchen from "@/assets/completed-kitchen.webp";
import drainCleaning from "@/assets/drain-cleaning.webp";
import faucetRepair from "@/assets/faucet-repair.webp";
import type { Blog } from "@/hooks/useBlogs";

// Shown only when the database has no published posts, so a fresh demo
// never renders an empty blog. Real posts from the dashboard replace them.
const created = "2026-01-15T09:00:00.000Z";

export const demoBlogs: Blog[] = [
  {
    id: "demo-1",
    slug: "signs-you-need-drain-cleaning",
    title: "5 Signs Your Drains Need Professional Cleaning",
    excerpt: "Slow drains, bad smells and gurgling pipes are early warnings. Here is when to call a pro.",
    content:
      "<p>Most drain problems start small. Catching them early saves money and prevents water damage.</p><h3>Watch for these signs</h3><ul><li>Water drains slowly in more than one fixture</li><li>Gurgling sounds from sinks or toilets</li><li>Bad smells that come back after cleaning</li><li>Water backing up in the shower when the toilet flushes</li><li>Fruit flies around sink drains</li></ul><p>Store-bought chemicals can damage pipes. A professional cleaning clears the full line, not just the first few feet.</p>",
    image_url: drainCleaning,
    category: "Plumbing Tips",
    read_time: "4 min read",
    is_featured: true,
    published: true,
    created_at: created,
    updated_at: created,
  },
  {
    id: "demo-2",
    slug: "fix-a-dripping-faucet",
    title: "Why a Dripping Faucet Costs More Than You Think",
    excerpt: "A slow drip can waste thousands of gallons a year. Learn what causes it and how it is fixed.",
    content:
      "<p>A dripping faucet is usually caused by a worn washer, O-ring or cartridge. Left alone, it wastes water and can stain fixtures.</p><h3>What a repair involves</h3><p>A plumber shuts off the supply, replaces the worn part and checks the seat for damage. Most repairs take under an hour.</p>",
    image_url: faucetRepair,
    category: "Tips & Tricks",
    read_time: "3 min read",
    is_featured: false,
    published: true,
    created_at: created,
    updated_at: created,
  },
  {
    id: "demo-3",
    slug: "bathroom-remodel-planning",
    title: "Planning a Bathroom Remodel: Plumbing Comes First",
    excerpt: "Moving a shower or adding a vanity? Get the plumbing plan right before the tile goes in.",
    content:
      "<p>Good remodels start behind the walls. Before you pick tile, confirm where supply lines and drains can go.</p><h3>Questions to ask</h3><ul><li>Can the drain be moved without major floor work?</li><li>Is the water heater big enough for a larger shower?</li><li>Do old pipes need replacing while walls are open?</li></ul>",
    image_url: bathroomRemodel,
    category: "Plumbing Tips",
    read_time: "5 min read",
    is_featured: false,
    published: true,
    created_at: created,
    updated_at: created,
  },
  {
    id: "demo-4",
    slug: "kitchen-sink-maintenance",
    title: "Simple Kitchen Sink Habits That Prevent Clogs",
    excerpt: "Keep grease, coffee grounds and food scraps out of your pipes with a few easy habits.",
    content:
      "<p>Kitchen clogs are mostly caused by grease and food waste building up over time.</p><h3>Easy habits</h3><ul><li>Wipe greasy pans before washing</li><li>Use a sink strainer</li><li>Run cold water when using the disposal</li><li>Flush the drain with hot water once a week</li></ul>",
    image_url: completedKitchen,
    category: "Tips & Tricks",
    read_time: "3 min read",
    is_featured: false,
    published: true,
    created_at: created,
    updated_at: created,
  },
];
