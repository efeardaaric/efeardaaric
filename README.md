<img src="./assets/sessions.svg" width="100%" alt="Efe Arda Arıç · Software development and financial data. Regular trading sessions in Tokyo, Istanbul, London and New York on 16 December 2026, shown in UTC." />

I build mobile apps and strategy games. Here I use JavaScript to explore two questions about markets. When do trading hours overlap, and when do short-term bonds yield more than long-term ones?

[**Market clock**](./sessions.mjs) · The header replays 16 December 2026. Istanbul, London and New York overlap for 30 minutes, from **14:30 to 15:00 UTC**.

<img src="./assets/yields.svg" width="100%" alt="U.S. Treasury monthly yields, 2021–2025. The 10-year yield fell below the 2-year yield for 26 months, from July 2022 through August 2024." />

**Reading the spread** · The coral bars mark the 26 months when the two-year yield exceeded the ten-year yield. The gap was widest in July 2023, at **93 basis points**.

[Chart code](./yields.mjs) · [Monthly data](./data/treasuries.csv) · Federal Reserve via FRED [GS2](https://fred.stlouisfed.org/series/GS2) / [GS10](https://fred.stlouisfed.org/series/GS10)

<details>
<summary>Run the charts locally with Node.js</summary>

```sh
node sessions.mjs 2026-12-16
node sessions.mjs 2026-12-16 --svg > clock.svg
node yields.mjs > treasuries.svg
```

The clock handles daylight saving time and Tokyo’s lunch break. It skips weekends and assumes regular hours on weekdays. Holidays and early closes are excluded from the model. The Treasury replay uses monthly averages from January 2021 through December 2025.

</details>

### Selected work

| Repository | What you can do | My commits |
| :--- | :--- | :---: |
| [**Metro Tycoon**](https://github.com/efeardaaric/MetroGame) | Build rail networks across three Turkish cities and balance demand against debt. · `Godot` | ![9](./assets/commits-9.svg) |
| [**Drective Interactive**](https://github.com/efeardaaric/DrectiveWebProject) | Explore the studio’s games, web projects and app support pages. · `Next.js` | ![6](./assets/commits-6.svg) |
| [**Careerly**](https://github.com/efeardaaric/Careerly) | Compare a CV with a job posting and export a tailored PDF. · `Flutter` `FastAPI` | ![5](./assets/commits-5.svg) |
| [**Drective redesign**](https://github.com/efeardaaric/Drective_New_Site) | Preview upcoming projects in English and Turkish. · `TypeScript` | ![5](./assets/commits-5.svg) |
| [**Nool**](https://github.com/efeardaaric/Nool) | Find local hotspots, share videos and chat. · `Flutter` `Supabase` | ![4](./assets/commits-4.svg) |
| [**Game Store**](https://github.com/efeardaaric/Eneba_Project) | Search a game catalog even when you misspell the title. · `React` `SQLite` | ![4](./assets/commits-4.svg) |

<sub>33 commits attributed to my account across these six public repositories on their default branches, as of 22 December 2026.</sub>
