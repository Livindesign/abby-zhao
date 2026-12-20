import type { Lang, ProfileData } from '../types/portfolio'

interface EditorialManifestoProps {
  profile: ProfileData
  lang: Lang
}

/**
 * 现代极简视觉宣言 + 4 项复合资历条（全无衬线、高留白、零复古感）
 */
export function EditorialManifesto({ profile, lang }: EditorialManifestoProps) {
  const credentials = [
    {
      code: '01',
      zhLabel: '58 集团 8 年设计经理',
      enLabel: '8 Yrs Design Manager @ 58',
      zhVal: '管理 10+ 人团队，横向统筹黄页 / 车 / 中台 3 大核心业务线',
      enVal: 'Managed 10+ designers across 3 core BUs',
    },
    {
      code: '02',
      zhLabel: '风火轮 DesignOps & AI 产品',
      enLabel: 'DesignOps & 0-to-1 AI Apps',
      zhVal: '主导组件提效工具与 AI 心理应用矩阵、AIGC 短剧 IP',
      enVal: 'Fenghuolun tooling, AI wellness suite & AIGC IP',
    },
    {
      code: '03',
      zhLabel: '全国 30 店万级珠宝商拍',
      enLabel: '10,000+ Jewelry Shoots',
      zhVal: '攻克高反光水晶透明材质控光，30 门店原创视觉闭环',
      enVal: 'Reflective macro lighting across 30 crystal stores',
    },
    {
      code: '04',
      zhLabel: '千场活动与千人 IP 肖像',
      enLabel: '1,000+ Live Events & IPs',
      zhVal: '大型沙龙即拍即传直出 + 商业精修排版短视频一人闭环',
      enVal: 'Tethered live delivery + retouching & video',
    },
  ]

  return (
    <section className="w-full bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="rounded-[32px] border border-[#09090B]/8 bg-[#F5F6F8] p-7 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#E11D48] uppercase">
                VISUAL PHILOSOPHY · 复合视角
              </p>
              <p className="mt-4 font-display text-2xl font-bold leading-[1.35] tracking-[-0.02em] text-[#09090B] sm:text-3xl lg:text-[34px]">
                {profile.manifesto[lang]}
              </p>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[13.5px] leading-[1.85] text-[#52555E]">
                {profile.bio[lang]}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((c) => (
              <div
                key={c.code}
                className="rounded-2xl border border-[#09090B]/6 bg-white p-5 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#E11D48]">
                  {c.code}
                </span>
                <p className="mt-2 font-display text-[14px] font-bold text-[#09090B]">
                  {lang === 'zh' ? c.zhLabel : c.enLabel}
                </p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#646770]">
                  {lang === 'zh' ? c.zhVal : c.enVal}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
