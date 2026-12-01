# Initial prompt and first usable output

Tool: Claude (claude.ai, agent workspace), model Claude Opus 5.5. Date: 2026-12-01.

The first version of the code was generated from the two prompts below (exchange 1 = plan, exchange 2 = implementation), together with the course PDFs and the template as context.

## Prompt 1 (planning, exact)
```
[attached: tsis01-template.zip, Lesson_14_-_Software_Engineering_-_TSIS_01.pdf, TSIS_01_Submission_Guide.pdf]
давай сделаем тсис по фоту. также как делали асайменты и практики. разрешено полное использование ии. keep it simple. пиши план шаг за шагом что делать. как я поняла что должно быть про меня. поэтому напиши все что требуется от меня информации текста фотки и тп.   хочу красивый сайт и обязательно добавить чтото красивое с музыкой. может крутящиеся пластинки или что-то такое.
```

## Prompt 2 (implementation, exact)
```
[attached: 6 photos — figurine collection, mirror selfie, selfie, desk with books and figures, turntable with RHCP album, turntable with Linkin Park album]
1 24B031006
2 Biryukova Mariya
3 Tuesday 13-16
4 ВТИПО ШИТИИ 3 курс , поступила в 24
5 131, а потом 134 лицей в Алмате
6 Объектно-ориентированное программирование и дизайн, Операционные системы и системное программирование, Алгоритмы и структуры данных, История Казахстана, Линейная алгебра для инженеровБ Весь разработка  ( сам напиши чему могла научиться )
7  Волейбол, спортзал , cycling чтение, Рисование , колллекцинориваое фигурок и музыкальных пластинок, музыка мое увлечение , математика нрав
8 Панк рок, рок, ню металл. Любимые группы Linkin Park, Limp Bizkir, RHCP< Rammstein, Slipknot, The cure, Muse,  Кино, КиШ, но и люблю обычную музыку ( Frank Sinatra^ Armstrong)
9 Играла за сборную Кбту по волейболу, недавно получила грамоту ну книжном марафоне от Кбту
10 Волейболом занималась
11 Сама ничего прям не создала. Делала лендинг для предприятий летом ( но там ничего не продала есть вроде ссылка на гите но посмотри та норм или нет gh repo clone MariaBir31/Landing-studio. Есть проект и лабки по вебке и по ооп. Также делала асайменты по самому софту
12 закончить кбту, возмодно потсупить на магиструтату. Найти работу по профессии. Хотелось бы в банке наверное
13 https://github.com/MariaBir31, 𝙼𝚊𝚜𝚑𝚊
14 https://github.com/MariaBir31
15 мне кажется можно бордовые коричневые и золотые будто освещение. Чтобы было красиво. Не сильно темноват              вот такие фотки подобрала возьми которые подходят
```

## First usable output
Folder [`first-output/`](first-output/) is a snapshot of `src/` at the end of exchange 2. Inside that same exchange the assistant ran automated browser checks on its own draft and fixed defects D-01…D-04 (see 04_testing.md) before this snapshot was taken; the earlier broken draft was not kept separately.
