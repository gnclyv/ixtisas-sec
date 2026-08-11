// Bu fayl həm app/page.js (form seçimləri), həm də
// app/api/recommendations/route.js (server-side validasiya) tərəfindən
// istifadə olunur ki, qrup siyahısı iki yerdə ayrı-ayrı saxlanılıb
// bir-birindən fərqli düşməsin.

// Qeyd: aşağıdakı qrup adları nümunə xarakterlidir. Realdakı DİM/DQTMK
// qrup bölgüsünə uyğun olaraq label sahəsini sərbəst dəyişə bilərsiniz —
// value sahəsi isə database-dəki group_name sütunu ilə eyni olmalıdır.
export const GROUPS = [
  { value: "I", label: "I qrup" },
  { value: "II", label: "II qrup" },
  { value: "III", label: "III qrup" },
  { value: "IV", label: "IV qrup" },
];

export const VALID_GROUP_VALUES = GROUPS.map((g) => g.value);

// "Şans zonası" — istifadəçinin real balından neçə bal yuxarı olan
// ixtisaslar da nəticələrə daxil edilsin.
export const CHANCE_ZONE = 15;

// Sistemdə mümkün olan ən yüksək bal (sadə sağlamlıq yoxlaması üçün).
export const MAX_POSSIBLE_SCORE = 700;
