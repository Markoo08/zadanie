# AI Workflow Dokumentácia

**Meno:** 

**Dátum začiatku:** 

**Dátum dokončenia:** 

**Zadanie:** Frontend / Backend

---

## 1. Použité AI Nástroje

Vyplň približný čas strávený s každým nástrojom:

- [ ] **Cursor IDE:** _____ hodín
- [ ] **Claude Code:** _____ hodín  
- [ ] **GitHub Copilot:** _____ hodín
- [ ] **ChatGPT:** _____ hodín
- [ ] **Claude.ai:** _____ hodín
- [ ] **Iné:** 

**Celkový čas vývoja (priližne):** _____ hodín

---

## 2. Zbierka Promptov

> 💡 **Tip:** Kopíruj presný text promptu! Priebežne dopĺňaj po každej feature.

### Prompt #1: _________________________________

**Nástroj:** [ Cursor / Claude Code / Copilot / ChatGPT / Iné ]  
**Kontext:** [ Setup projektu / OAuth implementácia / ... ]

**Prompt:**
```
[Sem vlož celý text promptu - presne ako si ho zadal do AI]
```

**Výsledok:**  
[ ] ✅ Fungoval perfektne (first try)  
[ ] ⭐⭐⭐⭐ Dobré, potreboval malé úpravy  
[ ] ⭐⭐⭐ OK, potreboval viac úprav  
[ ] ⭐⭐ Slabé, musel som veľa prepísať  
[ ] ❌ Nefungoval, musel som celé prepísať

**Čo som musel upraviť / opraviť:**
```
[Popíš čo si musel zmeniť. Ak nič, napíš "Nič, fungoval perfektne"]
```

**Poznámky / Learnings:**
```
[Prečo fungoval / nefungoval? Čo by si urobil inak?]
```



### Prompt #2: _________________________________

**Nástroj:**  claudie
**Kontext:** mpc na figmu

**Prompt:**
```
ok based on these viewframes in figma can you create page, use colours , fonts, gaps and  do it responsive  

```

**Výsledok:**  
error figma license limits:

Who can access the MCP server?
Access to the Figma MCP server depends on your Figma plan and seat type:

Users on the Starter plan or with View or Collab seats on paid plans will be limited to up to 6 tool calls per month.Plans, access, and permissions
Who can access


**Poznámky:**
```
po preskumani som zistil ze to moja figma licencia nepovoluje, spravil som .png ktore som vlozil do figma foldra a pokracoval .. na moje prekvapenie na zaklade screenov uz bolo naimplementovane aj dark mode,  a funkcny search usera.
```

---


### Prompt #3: _________________________________

**Nástroj:**  claudie
**Kontext:** OAUTH

**Prompt:**
```
lets add OAuth login,Login button ("Sign in with GitHub") OAuth flow
  Session management (login / logout) Display logged-in user:
  Avatar a meno v navbar
  Logout button Protected dashboard route
  Show public repos list (top 10): Repo name (link na GitHub) Description
  Stars count
  Primary language Last updated 

```

**Výsledok:**  
404


**Poznámky:**
```
skusil tom to takto brutforce, nefungovalo to tak som pokracoval v komunikacii
```

---

### Prompt #4: _________________________________

**Nástroj:**  claudie
**Kontext:** OAUTH 404

**Prompt:**
```
getting https://github.com/login/oauth/authorize?client_id=Markoo08&redirect_uri=http%3A%2F%2Flocalhost%3A4200%2Fauth%2Fcallback&scope=read%3Auser%20repo 404 (Not Found) 

```

**Výsledok:**  
404


**Poznámky:**
```
vysvetlil mi ze potrebujem aj lokalne spusti BE server odporucil a nainstaloval node server.js
```

---


### Prompt #5: _________________________________

**Nástroj:**  claudie
**Kontext:** OAUTH 404

**Prompt:**
```
http://localhost:4200/api/auth/github
  Request Method
  POST
  Status Code
  404 Not Found 

```

**Výsledok:**  
404


**Poznámky:**
```
povedal mi ze musim appku sparovat cez github co mi step by step  povedal fungovalo na prvy krat```
```
---


### Prompt #6: _________________________________

**Nástroj:**  claudie
**Kontext:** OAUTH 404

**Prompt:**
```
getting Authentication Failed
  Failed to complete authentication. Please try again.

  Back to Login 
```

**Výsledok:**  
404


**Poznámky:**
```
tu mi poradil ze ked som zmenil .env subor tak je vhodne resetnut node server.js 
to pomohlo a oauth fungoval.
```
---
## 3. Problémy a Riešenia 

> 💡 **Tip:** Problémy sú cenné! Ukazujú ako riešiš problémy s AI.

### Problém #1: _________________________________

**Čo sa stalo:**
```
[Detailný popis problému - čo nefungovalo? Aká bola chyba?]
```

**Prečo to vzniklo:**
```
[Tvoja analýza - prečo AI toto vygeneroval? Čo bolo v prompte zlé?]
```

**Ako som to vyriešil:**
```
[Krok za krokom - čo si urobil? Upravil prompt? Prepísal kód? Použil iný nástroj?]
```

**Čo som sa naučil:**
```
[Konkrétny learning pre budúcnosť - čo budeš robiť inak?]
```

**Screenshot / Kód:** [ ] Priložený

---

### Problém #2: _________________________________

**Čo sa stalo:**
```
```

**Prečo:**
```
```

**Riešenie:**
```
```

**Learning:**
```
```

## 4. Kľúčové Poznatky

### 4.1 Čo fungovalo výborne

**1.** 
```
[Príklad: Claude Code pre OAuth - fungoval first try, zero problémov]
```

**2.** 
```
```

**3.** 
```
```

**[ Pridaj viac ak chceš ]**

---

### 4.2 Čo bolo náročné

**1.** 
```
[Príklad: Figma MCP spacing - často o 4-8px vedľa, musel som manuálne opravovať]
```

**2.** 
```
```

**3.** 
```
```

---

### 4.3 Best Practices ktoré som objavil

**1.** 
```
[Príklad: Vždy špecifikuj verziu knižnice v prompte - "NextAuth.js v5"]
```

**2.** 
```
```

**3.** 
```
```

**4.** 
```
```

**5.** 
```
```

---

### 4.4 Moje Top 3 Tipy Pre Ostatných

**Tip #1:**
```
[Konkrétny, actionable tip]
```

**Tip #2:**
```
```

**Tip #3:**
```
```

---

## 6. Reflexia a Závery

### 6.1 Efektivita AI nástrojov

**Ktorý nástroj bol najužitočnejší?** _________________________________

**Prečo?**
```
```

**Ktorý nástroj bol najmenej užitočný?** _________________________________

**Prečo?**
```
```

---

### 6.2 Najväčšie prekvapenie
```
[Čo ťa najviac prekvapilo pri práci s AI?]
```

---

### 6.3 Najväčšia frustrácia
```
[Čo bolo najfrustrujúcejšie?]
```

---

### 6.4 Najväčší "AHA!" moment
```
[Kedy ti došlo niečo dôležité o AI alebo o developmente?]
```

---

### 6.5 Čo by som urobil inak
```
[Keby si začínal znova, čo by si zmenil?]
```

### 6.6 Hlavný odkaz pre ostatných
```
[Keby si mal povedať jednu vec kolegom o AI development, čo by to bylo?]
```
