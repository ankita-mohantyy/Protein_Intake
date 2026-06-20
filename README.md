# ProteinINTAKE 🥗

A smart protein intake calculator that finds all possible food combinations to match your daily protein target. Never be confused about your protein sources again!

## 🎯 Features

- **Smart Combination Finder**: Enter your target protein amount and discover all possible food combinations that match it exactly
- **Browse All Options**: Navigate through every valid combination using intuitive Previous/Next buttons
- **Detailed Breakdown**: See exactly which foods and serving sizes make up each combination
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Real Protein Data**: Built-in database of common protein sources with accurate serving sizes
- **Visual Feedback**: Beautiful UI with smooth animations and intuitive controls

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or download the project:
```bash
cd proteinINTAKE
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📖 How to Use

1. **Enter Target Protein**: Input your desired protein amount in grams (e.g., 50g, 100g)
2. **View Results**: See all possible food combinations that add up to your target
3. **Browse Combinations**: Use the "Previous" and "Next" buttons to explore different options
4. **Track Progress**: The counter shows which option you're viewing (e.g., "Option 1 of 15")
5. **Select Your Combo**: Choose the combination that best fits your dietary preferences

## 🏗️ Project Structure

```
src/
├── App.jsx                 # Main application component with state management
├── main.jsx               # Application entry point
├── components/
│   ├── Header.jsx         # Application header
│   ├── InputForm.jsx      # Protein target input form
│   ├── ResultsList.jsx    # Combination display and pagination
│   └── FloatingIcons.jsx  # Decorative floating UI elements
├── styles/
│   ├── App.css            # Main app styles
│   ├── Header.css         # Header styling
│   ├── InputForm.css      # Form styling
│   ├── ResultsList.css    # Results and pagination styles
│   ├── FloatingIcons.css  # Floating icons styling
│   └── index.css          # Global styles
└── utils/
    ├── proteinData.js     # Database of protein sources
    └── subsetofSum.js     # Algorithm for finding protein combinations
```

## 🔧 Technology Stack

- **React 18**: UI framework
- **Vite**: Lightning-fast build tool
- **CSS3**: Styling with gradients and animations
- **JavaScript ES6+**: Modern JavaScript

## 🧮 How It Works

### The Algorithm
The application uses a **backtracking algorithm** (subset sum variant) to find all possible combinations of food items that exactly match your target protein amount.

```
Algorithm Flow:
1. Start with an empty combination
2. For each food item, decide to include it or exclude it
3. If the sum matches the target, save the combination
4. If the sum exceeds the target, stop exploring that branch
5. Return all valid combinations found
```

### Pagination
Once all combinations are found, they're displayed one at a time with:
- Navigation buttons to move between options
- A counter showing your current position (e.g., "Option 3 of 8")
- Disabled states to prevent going out of bounds

## 📊 Data Structure

Each protein source contains:
```javascript
{
  name: "Chicken Breast",
  protein: 31,           // grams per serving
  serving: "100g"        // standard serving size
}
```

## 💡 Example Usage

**Scenario**: You want exactly 50g of protein

**Possible Results**:
- Option 1: Chicken Breast (100g) + Egg (1 large)
- Option 2: Greek Yogurt (200g) + Almonds (1/4 cup)
- Option 3: Tofu (200g) + Lentils (1 cup cooked)

## 🎨 Design Features

- **Golden Yellow Theme**: Eye-catching protein cards
- **Blue Accents**: Navigation and total protein highlights
- **Smooth Animations**: Slide-in effects and hover transitions
- **Mobile Optimized**: Touch-friendly buttons and responsive layout

## 📱 Responsive Design

The app is fully responsive and works great on:
- 💻 Desktop (1920px and above)
- 📱 Tablet (768px - 1024px)
- 📲 Mobile (320px - 767px)

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📝 Notes

- All combinations are found exhaustively - the algorithm explores every possibility
- Performance is optimized for protein databases up to several hundred items
- Results are sorted by discovery order (depth-first search)

## 🤝 Contributing

Feel free to customize the protein database in `src/utils/proteinData.js` to add more food items or modify existing ones!

## 📄 License

This project is open source and available for personal and educational use.

---

**Happy calculating!** 💪 Use ProteinINTAKE to make informed nutrition decisions and find the perfect protein combinations for your dietary goals.
