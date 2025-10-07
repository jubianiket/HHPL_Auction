# **App Name**: HHPL Auction Maestro

## Core Features:

- User Authentication and Roles: Secure user authentication with Firebase Auth, supporting Admin, Auctioneer, and Team Manager roles.
- Auction Management: Admin interface to create and manage auctions, teams, players, and categories.
- Real-time Bidding: Enable team managers to place bids in real-time with live updates on the highest bid, remaining budget, and auction status. Also incorporate anomaly detection to flag potentially fraudulent bids.
- Auctioneer Controls: Auctioneer dashboard with controls to start, pause, and finalize auctions, manage player sequence, and mark players as sold or unsold.
- Automated Bid Increment Suggestions: An AI tool which, based on the category and base price of a player, suggests optimal bid increments to the auctioneer during live auctions. 
- Results and Reporting: Display auction results with sold/unsold players, team names, and sold prices, with filtering options by category, team, and player status.
- Data Persistence: Atomic and consistent transactions managed through batched writes

## Style Guidelines:

- Primary color: Saturated red (#E53935), mirroring HHPL branding.
- Background color: Desaturated red (#260A09), providing a dark theme.
- Accent color: Gold (#FFD700), emphasizing key elements and branding.
- Body and headline font: 'Inter' sans-serif for a modern, objective feel, suitable for both headlines and body text.
- Use consistent and clear icons from a library like FontAwesome or Material Icons.
- Responsive layout with clear sections for different roles (Admin, Auctioneer, Bidder), optimized for tablet and desktop.
- Subtle animations and transitions for real-time updates, such as bid highlights and player status changes.