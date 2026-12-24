# site-instruction Specification

## Purpose

Способность сайта предоставлять страницу «Инструкция» с описанием функционала: для кого сервис, какой вопрос он решает и пошаговая инструкция пользования, доступная через пункт «Инструкция» в шапке сайта.

## Requirements

### Requirement: Instruction link visible in header

Навигация шапки сайта SHALL содержать пункт «Инструкция», доступный для перехода.

#### Scenario: User sees instruction link in header

- **WHEN** пользователь открывает любую страницу сайта
- **THEN** в шапке сайта отображается пункт навигации «Инструкция»

### Requirement: Instruction page opens on click

При нажатии на пункт «Инструкция» в шапке сайта SHALL открываться страница с описанием функционала.

#### Scenario: User navigates to instruction page

- **WHEN** пользователь нажимает «Инструкция» в шапке сайта
- **THEN** открывается страница `/instruction` с описанием того, для кого сервис, какой вопрос он решает и пошаговой инструкцией пользования

### Requirement: Instruction page content

Страница инструкции SHALL содержать разделы: для кого сервис, какой вопрос он решает и пошаговая инструкция пользования.

#### Scenario: Instruction page displays all sections

- **WHEN** пользователь открывает страницу `/instruction`
- **THEN** на странице присутствуют разделы «Для кого», «Какой вопрос решает» и «Пошаговая инструкция пользования»

### Requirement: Instruction page names the author

Страница инструкции SHALL содержать имя автора сайта.

#### Scenario: Instruction page displays author name

- **WHEN** пользователь открывает страницу `/instruction`
- **THEN** на странице отображается имя автора сайта — Иван
