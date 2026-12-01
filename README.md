# Order Of The Nose

Version: 1.3.2  
Developer: QuaReack  
Faction ID: 49903

## About

Order Of The Nose is a private faction userscript designed to improve communication, organisation and teamwork during chains and ranked wars.

## Features

- Chain watcher tracking
- Personal war hit counter
- Faction war leaderboard
- Manual HELP requests
- Target claiming (maximum 3 targets per member)
- Automatic reservation expiration
- FFScouter battle stat estimates
- Enemy statuses and hospital countdowns
- Manual attack page shortcuts
- Adjustable position and transparency

## Installation

Compatible with Torn PDA and Tampermonkey.

Requires a dedicated Public Only Torn API key.

Install or update:
https://raw.githubusercontent.com/QuaReack/Order-Of-The-Nose/main/OrderOfTheNose.user.js

## Security and Privacy

The script uses Torn's official API, FFScouter and Supabase. Access is restricted to verified faction members.

API request limits, automatic cooldowns, invalid-key protection and temporary authentication sessions are implemented.

Data is stored in Supabase and local userscript storage. Coordination data is shared with verified faction members. Project administrators can access stored data.

Member API keys are stored locally and transmitted securely for verification. The backend is designed not to retain raw member keys. Separate operator keys are stored as server secrets.

The complete API data policy is available within the script before authentication.

## Compliance

The script does not automate attacks, item usage or any other gameplay actions.

All automatic processes are limited to API data retrieval, authentication, information synchronisation and database maintenance.

Official Torn staff compliance review is pending.

## Support

For feedback, suggestions or bug reports, contact QuaReack.

Created for the faction, by the faction.
