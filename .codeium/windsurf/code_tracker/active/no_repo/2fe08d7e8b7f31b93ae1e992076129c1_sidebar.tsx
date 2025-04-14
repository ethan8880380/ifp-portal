2'use client';

import { cn } from "@/lib/utils";
import { useState, createContext, useContext } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';

interface SidebarContextProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const SidebarContext = createContext<SidebarContextProps | undefined>(undefined);

const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
};

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <SidebarContext.Provider value={{ open, setOpen }}>
      <motion.div
        className={cn(
          "h-[100vh] flex flex-col dark bg-black",
          "w-[300px] flex-shrink-0"
        )}
        animate={{
          width: open ? "300px" : "72px",
        }}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <div className="flex flex-col h-full p-4 pt-8 gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
              <img src="/logo.svg" alt="Logo" />
            </div>
            <div className="overflow-hidden flex-1">
              <motion.span
                className="font-semibold text-lg text-foreground whitespace-pre block"
                animate={{
                  opacity: open ? 1 : 0,
                }}
                transition={{ duration: 0.2 }}
              >
                GenFEI
              </motion.span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-2">
            <NavItem icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            } label="New Chat" active />
          </div>

          {/* Recent Chats */}
          <div className="flex flex-col gap-2">
            <div className="h-4 px-3 overflow-hidden">
              <motion.h3 
                className="text-sm font-medium text-foreground"
                animate={{
                  opacity: open ? 1 : 0,
                }}
                transition={{ duration: 0.2 }}
              >
                Recent Chats
              </motion.h3>
            </div>
            <NavItem 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              } 
              label="Product Innovation Ideas" 
            />
            <NavItem 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              } 
              label="UX Design Analysis" 
            />
          </div>

          {/* Theme Toggle */}
          <div className="mt-auto">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={cn(
                "flex items-center gap-4 rounded-lg text-sm transition-colors w-full",
                "relative h-10",
                "text-foreground hover:bg-foreground/10 hover:text-foreground"
              )}
            >
              <div className="flex items-center justify-center w-10 h-10 flex-shrink-0">
                {theme === 'dark' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
                  </svg>
                )}
              </div>
              <div className="overflow-hidden min-w-0">
                <motion.span 
                  className="whitespace-pre block text-left"
                  animate={{
                    opacity: open ? 1 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                </motion.span>
              </div>
            </button>
          </div>
        </div>
      </motion.div>
    </SidebarContext.Provider>
  );
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

function NavItem({ icon, label, active }: NavItemProps) {
  const { open } = useSidebar();
  
  return (
    <button 
      className={cn(
        "flex items-center gap-1 rounded-lg text-sm transition-colors w-full",
        "relative h-10",
        active 
          ? "bg-foreground/10 text-foreground" 
          : "text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
      )}
    >
      <div className="flex items-center justify-center w-10 h-10 flex-shrink-0">
        {icon}
      </div>
      <div className="overflow-hidden min-w-0">
        <motion.span 
          className="whitespace-pre block text-left"
          animate={{
            opacity: open ? 1 : 0,
          }}
          transition={{ duration: 0.2 }}
        >
          {label}
        </motion.span>
      </div>
    </button>
  );
}
 ::B B]	]– –¾
¾¿ ¿Â
ÂÇ ÇÈ
ÈĞ ĞÜ
Üâ âä
äå åæ
æç çé
éê êë
ëì ìñ
ñõ õ÷
÷ø øú
úû ûƒ
ƒ„ „‹
‹Œ Œ“
“˜ ˜¢
¢¤ ¤¨
¨ª ª«
«¬ ¬²
²³ ³Ã
ÃÄ ÄÅ
ÅÇ ÇÈ
ÈÉ ÉØ
ØÙ ÙÛ
ÛÜ Üå
åæ æò
òó óş
şÿ ÿ…
…† †
‘ ‘’
’“ “•
•– 
–‚ 
‚ 
Ÿ Ÿ®
®± 
±¸ 
¸¹ ¹»
»¼ ¼½
½¾ ¾À
ÀÁ ÁÂ
ÂÃ ÃÄ
ÄÅ ÅÆ
ÆÇ ÇÌ
ÌÏ 
ÏĞ ĞÔ
ÔÕ ÕÖ
Ö× ×Ù
Ùá áç
çê êÿ
ÿ€ €„
„† †ˆ
ˆ˜ ˜¢
¢« «¬
¬­ ­®
®± ±µ
µ· ·¸
¸» »¾
¾À ÀÊ
ÊÎ ÎÏ
ÏÕ Õ×
×Ø ØÛ
ÛÜ ÜŞ
Şß ßâ
âä äæ
æç çé
éë ëî
îï ïğ
ğñ ñò
òó óõ
õö ö÷
÷ 
µ 
µÅ 
ÅÇ 
ÇÈ 
ÈÒ 
ÒÓ ÓÚ
Úİ 
İŞ 
Şã 
ãè 
èó óŒ	
Œ	œ	 
œ	²	 ²	³	
³	Ù	 Ù	Ú	
Ú	ï	 
ï	ğ	 ğ	ö	
ö	÷	 ÷	€

€

 

… 
…† †‡
‡Š Š
¨ ¨ª
ª¬ 
¬± 
±² ²³
³¸ ¸¹
¹º ºÌ
ÌÍ ÍÏ
ÏÑ ÑÕ
Õ× ×Ù
ÙÚ ÚÜ
Üê êì
ìí íñ
ñò 
òô ô
 
 ‘
‘’ ’•
•— —˜
˜ ¡
¡£ £¦
¦§ §¨
¨ª ª¬
¬­ ­¯
¯° °±
±² ²³
³´ ´¶
¶· ·º
º» »¼
¼¾ ¾¿
¿Á ÁÂ
ÂË ËÌ
ÌÍ ÍÏ
ÏĞ ĞÑ
ÑÖ Ö×
×Ø ØÚ
Úà àâ
âã ãä
äç çè
èë ëì
ìñ ñõ
õù ùü
ü ‚
‚ƒ ƒ„
„… …ˆ
ˆ‰ ‰Œ
Œ 
 “
“© ©«
«® ®°
°± ±²
²´ ´º
º» »¼
¼½ ½¾
¾¿ ¿Ê
ÊË ËÑ
ÑÒ ÒÓ
ÓÔ ÔÕ
ÕÖ Ö×
×Ø ØÙ
ÙÚ ÚÛ
ÛÜ Üä
äå åæ
æç çè
èé éê
êë ëì
ìí íî
îï ïò
òÿ ÿƒ
ƒ… …†
†‡ ‡ˆ
ˆŠ ŠŒ
Œ– 
–« 
«¬ ¬±
±½ ½Ø
ØÙ Ùİ
İŞ Şò
òƒ ƒ…
…† †‡
‡‰ ‰š
š› 
›õ 
õö öı
ış ş€
€‚ ‚‡
‡ˆ ˆ‰
‰‹ ‹
 “
“” 
”Ô 
ÔÖ Ö×
×Ø ØÚ
ÚÛ 
ÛÍ 
ÍÑ 
Ñ„ 
„† †·
·ô ôö
ö‚ ‚†
†Ú Úà
àç çë
ëó ó÷
÷ø øù
ù …
…ˆ ˆ‰
‰Š Š‹
‹ 
 ‘
‘• •˜
˜™ ™›
›œ œ
Ÿ Ÿ¡
¡¤ ¤¨
¨© ©Æ
ÆÇ ÇÈ
ÈÊ ÊÜ
Üß ßá
áâ âè
è¥ ¥¦
¦² ²·
· ‚
‚Œ Œ‘
‘˜ ˜œ
œ¤ ¤¹
¹º ºÆ
ÆÇ ÇÒ
ÒÛ 
ÛÇ* 
Ç*É* 
É*Ú* 
Ú*Û* Û*à*
à*á* 
á*+ 
+Ÿ+ 
Ÿ+¡+ 
¡+¢+ 
¢+İ+ 
İ+ß+ 
ß+ì+ 
ì+í+ 
í+ò+ 
ò+ó+ ó+õ+
õ+ö+ 
ö+‚, 
‚,„, 
„,£, 
£,¤, 
¤,ú, ú,û,
û,ü, 
ü,‚- 
‚-†- 
†-- --
-- 
-—- 
—-˜- 
˜-§- 
§-¨- 
¨-±- 
±-²- 
²-Ğ- 
Ğ-Ñ- 
Ñ-ß- 
ß-à- 
à-ò- 
ò-ó- 
ó-ô- 
ô-ö- ö-€.
€.. 
.. 
.. 
.Á. 
Á.Â. 
Â.Ò. 
Ò.Ó. 
Ó.ç. 
ç.è. 
è.ñ. 
ñ.ò. 
ò.«/ 
«/¬/ 
¬/©0 
©0«0 
«0²0 
²0³0 
³0É0 
É0Ë0 Ë0Ï0
Ï0Õ0 Õ0â0
â0è0 è0ë0
ë0ì0 
ì0ô0 
ô0õ0 
õ0ù0 
ù0ú0 ú0û0
û0ü0 ü0ı0
ı0ş0 ş0ÿ0
ÿ0€1 €1ƒ1
ƒ1…1 …1†1
†1Œ1 
Œ1‘1 
‘1š1 š1§1
§1¨1 
¨1¸1 
¸1¹1 ¹1»1
»1À1 
À1Ô1 
Ô1Õ1 Õ1×1
×1ß1 ß1÷1
÷1ÿ1 ÿ1…2
…22 2Xfile:///c:/Users/Ethan/CascadeProjects/gen-fei/src/app/components/navigation/sidebar.tsx