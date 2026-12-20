import { ArrowUpRight, Stack } from '@phosphor-icons/react'
import type { DesignCaseItem, Lang } from '../types/portfolio'

interface DesignCasesCinemaProps {
  cases: DesignCaseItem[]
  lang: Lang
  onSelectCase: (item: DesignCaseItem) => void
}

/**
 * 竖向编辑部设计管理卷宗（Sticky Index + Editorial Dossier）：
 * - 彻底抛弃横向电影滚轴卡片，改用左栏粘性卷宗索引 + 右栏大版面杂志级案例档案
 * - 每份卷宗清晰呈现角色、大幅视觉、量化凭证与可点击展开的 5 步治理架构抽屉
 */
export function DesignCasesCinema({
  cases,
  lang,
  onSelectCase,
}: DesignCasesCinemaProps) {
  return (
    <section
      id="dossier"
      className="w-full border-b border-[#171513]/14 bg-[#F3EFE7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* 左侧 4 栏：Sticky 固定卷宗目录 */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-[#B84A27] uppercase">
                <Stack size={14} />
                <span>
                  {lang === 'zh'
                    ? 'ROOM 02 · DESIGN LEADERSHIP DOSSIER'
                    : 'ROOM 02 · DESIGN LEADERSHIP DOSSIER'}
                </span>
              </div>

              <h2 className="mt-4 font-editorial text-4xl font-normal leading-[1.08] tracking-tight text-[#171513] sm:text-5xl">
                {lang === 'zh' ? (
                  <>
                    设计管理与
                    <br />
                    <span className="italic text-[#B84A27]">商业视觉全案</span>
                  </>
                ) : (
                  <>
                    Design Leadership
                    <br />
                    <span className="italic text-[#B84A27]">&amp; Brand Dossiers</span>
                  </>
                )}
              </h2>

              <p className="mt-5 text-[14px] leading-[1.85] text-[#5C544B]">
                {lang === 'zh'
                  ? '从 58 集团 10+ 人团队 DesignOps 治理，到 0→1 AI 产品矩阵与全国 30 家连锁水晶门店全渠道视觉闭环。点击任一卷宗审阅 5 阶段方法论架构图。'
                  : 'From 58 Group DesignOps governance across 10+ designers to 0-to-1 AI apps and 30-store brand systems. Select any dossier to inspect its 5-stage operational blueprint.'}
              </p>

              {/* 左侧快捷锚点索引 */}
              <div className="mt-10 hidden divide-y divide-[#171513]/12 border-t border-b border-[#171513]/14 lg:block">
                {cases.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#case-${item.id}`}
                    className="group flex items-baseline justify-between gap-4 py-3.5 transition-colors hover:text-[#B84A27]"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] text-[#B84A27]">
                        0{idx + 1}
                      </span>
                      <span className="text-[13px] font-medium text-[#171513] transition-colors group-hover:text-[#B84A27]">
                        {item.title[lang]}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-[#665E55]">
                      {item.year}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* 右侧 8 栏：大版面杂志卷宗堆栈 */}
          <div className="space-y-20 lg:col-span-8 lg:space-y-28">
            {cases.map((item, idx) => (
              <article
                key={item.id}
                id={`case-${item.id}`}
                className="scroll-mt-24 border-t border-[#171513]/18 pt-8"
              >
                {/* 卷宗页眉 */}
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] text-[#665E55] uppercase">
                  <span className="text-[#B84A27]">
                    DOSSIER 0{idx + 1} · {item.category[lang]}
                  </span>
                  <span>
                    {item.role[lang]} · {item.year}
                  </span>
                </div>

                {/* 卷宗主标题与副题 */}
                <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-editorial text-3xl font-medium leading-[1.18] tracking-tight text-[#171513] sm:text-4xl">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-2.5 max-w-2xl text-[14px] leading-relaxed text-[#5C544B]">
                      {item.subtitle[lang]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectCase(item)}
                    className="group inline-flex shrink-0 items-center gap-2 border border-[#171513] bg-[#171513] px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-[#F3EFE7] uppercase transition-colors hover:border-[#B84A27] hover:bg-[#B84A27]"
                  >
                    <span>
                      {lang === 'zh' ? '展开蓝图与全案' : 'Open Blueprint'}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </div>

                {/* 大幅视觉封面 */}
                <div
                  onClick={() => onSelectCase(item)}
                  data-cursor={lang === 'zh' ? '阅读全案' : 'DOSSIER'}
                  className="editorial-frame-shadow group relative mt-7 aspect-[16/9] w-full cursor-pointer overflow-hidden bg-[#171513]"
                >
                  <img
                    src={item.coverImage}
                    alt={item.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>

                {/* 4 格瑞士细线关键成果数据 */}
                <div className="mt-6 grid grid-cols-2 border-y border-[#171513]/14 sm:grid-cols-4">
                  {item.metrics.map((m, mIdx) => (
                    <div
                      key={m.label.zh}
                      className={`py-4 ${
                        mIdx > 0 ? 'sm:border-l sm:border-[#171513]/12 sm:pl-4' : ''
                      } ${mIdx % 2 === 1 ? 'border-l border-[#171513]/12 pl-4 sm:pl-4' : 'pr-3'} ${
                        mIdx >= 2 ? 'border-t border-[#171513]/12 sm:border-t-0' : ''
                      }`}
                    >
                      <p className="font-editorial text-2xl font-semibold text-[#171513]">
                        {m.value}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-[#665E55]">
                        {m.label[lang]}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 摘要正文 + 标签 */}
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12">
                  <p className="text-[14px] leading-[1.85] text-[#4A433C] sm:col-span-8">
                    {item.summary[lang]}
                  </p>
                  <div className="flex flex-wrap content-start gap-1.5 sm:col-span-4 sm:justify-end">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#171513]/15 bg-[#EAE3D5]/70 px-2.5 py-1 font-mono text-[10px] text-[#4A433C]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
