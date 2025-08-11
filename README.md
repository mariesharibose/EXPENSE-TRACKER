# Expense Splitter

A responsive web application built with React.js and Tailwind CSS that allows users to easily split expenses between multiple participants. The app automatically calculates the minimum number of transactions required to settle all debts using an optimized net balance settlement algorithm.

## Features

- **Participant Management**: Add and remove participants with validation
- **Expense Tracking**: Record expenses with amount, payer, and description
- **Smart Settlement**: Automatically calculates minimum transactions needed
- **Responsive Design**: Mobile-friendly interface that works on all devices
- **Data Persistence**: All data is saved to localStorage and restored on page refresh
- **Clean UI**: Intuitive interface with clear visual hierarchy

## How It Works

1. **Add Participants**: Start by adding the people who will be splitting expenses
2. **Record Expenses**: Add expenses with details about who paid and how much
3. **View Settlement**: See exactly who owes whom and how much
4. **Settle Debts**: Use the settlement information to make payments

## Settlement Algorithm

The app uses a net balance settlement algorithm that:
- Calculates each person's net balance (what they paid minus their fair share)
- Minimizes the number of transactions needed to settle all debts
- Provides clear "A owes B ₹X" format for easy understanding

## Technology Stack

- **React 18** with TypeScript for type safety
- **Tailwind CSS** for responsive styling
- **Vite** for fast development and building
- **localStorage** for data persistence

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone or download the project files
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage Examples

### Example Scenario
- **Participants**: Alice, Bob, Charlie
- **Expenses**:
  - Dinner: ₹300 (paid by Alice)
  - Movie tickets: ₹150 (paid by Bob)
  - Taxi: ₹90 (paid by Alice)

**Total**: ₹540  
**Per person**: ₹180

**Settlement**:
- Charlie owes Alice ₹180
- Bob owes Alice ₹30

This requires only 2 transactions instead of multiple complex payments.

## Project Structure

```
src/
├── components/          # React components
│   ├── ParticipantManager.tsx
│   ├── ExpenseForm.tsx
│   ├── ExpenseList.tsx
│   ├── SettlementDisplay.tsx
│   └── index.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   ├── debtCalculator.ts
│   ├── localStorage.ts
│   └── index.ts
├── App.tsx             # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## Key Features Explained

### Debt Calculation
The settlement algorithm works by:
1. Calculating total expenses and per-person share
2. Determining each person's net balance
3. Matching creditors (positive balance) with debtors (negative balance)
4. Optimizing to minimize transaction count

### Data Persistence
- All data is automatically saved to browser localStorage
- Data persists across browser sessions
- No server required - works completely offline

### Responsive Design
- Mobile-first design approach
- Touch-friendly interface elements
- Optimized for screens from 320px to desktop
- Progressive Web App (PWA) ready

## Browser Support

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## Contributing

This is a standalone project. To modify or extend:

1. Fork the project
2. Create your feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Troubleshooting

### Common Issues

1. **Data not persisting**: Check if localStorage is enabled in your browser
2. **Styling issues**: Ensure Tailwind CSS is properly configured
3. **Build errors**: Make sure all dependencies are installed with `npm install`

### Development Tips

- Use browser developer tools to inspect localStorage data
- The debt calculation logic can be tested by uncommenting the test import in App.tsx
- All components are designed to be reusable and modular

## Future Enhancements

Potential features that could be added:
- Export settlement data to PDF or CSV
- Multiple currency support
- Expense categories and filtering
- User accounts and cloud sync
- Receipt photo uploads
- Group expense history
- Split by percentage or custom amounts
