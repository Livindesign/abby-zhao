import type { Lang, ProfileData } from '../types/portfolio'

interface EditorialManifestoProps {
  profile: ProfileData
  lang: Lang
}

/**
 * 策展人卷首语与双栖索引（Editorial Essay）：
 * - 彻底摒弃跑马灯与卡片数字墙，改为纯正出版物双栏卷首语 + 4 项复合资质细线注脚表
 */
export function EditorialManifesto({ profile, lang }: EditorialManifestoProps) {
  const credentials = [
    {
      index: 'I',
      zhLabel: '大厂设计治理',
      enLabel: 'Enterprise Governance',
      zhVal: '58 集团 8 年设计经理 · 统筹黄页/车/中台 10+ 人团队',
      enVal: '8 Yrs Design Manager at 58 Group · 10+ Designers across 3 BUs',
    },
    {
      index: 'II',
      zhLabel: 'DesignOps 与 AI',
      enLabel: 'DesignOps & AIGC',
      zhVal: '主导「风火轮」提效工具、0→1 AI 心理产品矩阵与 AI 短剧 IP',
      enVal: 'Co-led Fenghuolun DesignOps, 0-to-1 AI Wellness Apps & AIGC IP',
    },
    {
      index: 'III',
      zhLabel: '高反光商业棚拍',
      enLabel: 'Reflective Studio Craft',
      zhVal: '全国 30 家连锁水晶门店 10,000+ 件高反光珠宝静物交付',
      enVal: '10,000+ Reflective Crystal & Jewelry Studio Shoots across 30 Stores',
    },
    {
      index: 'IV',
      zhLabel: '千场活动与人物 IP',
      enLabel: 'Live & Portrait Direction',
      zhVal: '1,000+ 场活动即拍即传、1,000+ 人次主理人情绪肖像与排版闭环',
      enVal: '1,000+ Live Events Fast-Turnaround & 1,000+ Founder IP Portraits',
    },
  ]

  return (
    <section className="w-full border-b border-[#171513]/14 bg-[#F3EFE7] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* 左栏：大号衬线序言 */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#B84A27] uppercase">
              {lang === 'zh' ? 'EDITORIAL STATEMENT · 视觉哲学' : 'EDITORIAL STATEMENT'}
            </p>
            <blockquote className="mt-5 font-editorial text-2xl leading-[1.45] font-normal text-[#171513] sm:text-3xl lg:text-[34px]">
              “{profile.manifesto[lang]}”
            </blockquote>
            <p className="mt-6 max-w-2xl text-[15px] leading-[1.9] text-[#5C544B]">
              {profile.bio[lang]}
            </p>
          </div>

          {/* 右栏：瑞士 1px 细线双栖凭证注脚表 */}
          <div className="flex flex-col justify-between border-t border-[#171513]/14 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#665E55] uppercase">
              {lang === 'zh' ? 'DUAL-TRACK CREDENTIALS · 复合履历坐标' : 'DUAL-TRACK CREDENTIALS'}
            </p>

            <dl className="mt-5 divide-y divide-[#171513]/12">
              {credentials.map((item) => (
                <div key={item.index} className="grid grid-cols-12 gap-3 py-4">
                  <dt className="col-span-4 flex items-baseline gap-2.5">
                    <span className="font-editorial text-sm italic text-[#B84A27]">
                      {item.index}.
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-[#171513] uppercase">
                      {lang === 'zh' ? item.zhLabel : item.enLabel}
                    </span>
                  </dt>
                  <dd className="col-span-8 text-[13px] leading-relaxed text-[#4A433C]">
                    {lang === 'zh' ? item.zhVal : item.enVal}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
