import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function InstructionPage() {
  return (
    <div className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-10 p-6 lg:grid-cols-2">
      <div className="flex flex-col items-start gap-4">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          ИНСТРУКЦИЯ
        </span>
        <h1 className="text-3xl font-semibold">Инструкция по записи на звонок</h1>
        <p className="text-muted-foreground">
          Здесь вы найдёте описание функционала сайта: для кого он, какой вопрос
          решает и пошаговая инструкция пользования.
        </p>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Для кого этот сайт</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Владельцу, который хочет выделить время для встреч.</li>
              <li>Гостю, который хочет записаться на свободный слот.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Какой вопрос решает</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Сайт помогает подобрать свободное время для встречи без лишних
              шагов: гость выбирает тип встречи, открывает календарь на ближайшие
              14 дней и записывается на свободный слот.
            </p>
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Пошаговая инструкция пользования</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Нажмите «Записаться» в шапке сайта.</li>
              <li>Выберите тип встречи.</li>
              <li>Откройте календарь и выберите свободный слот.</li>
              <li>Нажмите «Продолжить» и введите ваше имя.</li>
              <li>Подтвердите запись.</li>
            </ol>
          </CardContent>
        </Card>

        <Card className="w-full mt-4">
          <CardHeader>
            <CardTitle>Автор сайта</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Иван</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
