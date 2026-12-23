"use client";

import type { Chapter } from "@/data/content";
import { ArrowUpOutlined, GithubOutlined } from "@ant-design/icons";

const skillCapabilities: Record<string, string[]> = {
  SevenWriter: ["中文写作", "内容诊断", "独立复审"],
  SevenDesign: ["页面设计", "组件选型", "视觉复审"],
  SevenVisual: ["解释性视觉", "角色一致性", "空间表达"],
  SevenCompress: ["媒体压缩", "格式转换", "结果验证"],
  Seven3DAvatar: ["照片转 3D", "表情绑定", "多角度验收"],
};

export default function SkillsCatalog({ chapter }: { chapter: Chapter }) {
  return (
    <div className="skills-catalog">
      <div className="skills-catalog-heading">
        <span>工具目录 <span className="skills-count">{String(chapter.details.length).padStart(2, "0")}</span></span>
        <span><GithubOutlined aria-hidden="true" /> 开源 · 可安装 · 持续迭代</span>
      </div>
      <ol className="skills-list">
        {chapter.details.map(([meta, title, description, href, hero], index) => (
          <li key={title}>
            <a className="skill-entry" href={href} target="_blank" rel="noreferrer" aria-label={`${title}：${description}（在新标签页打开 GitHub）`}>
              <span className="skill-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className="skill-identity">
                <span className="skill-category">{meta}</span>
                <h2>{title}</h2>
              </div>
              <div className="skill-summary">
                <p>{description}</p>
                <ul className="skill-capabilities" aria-label="主要能力">
                  {(skillCapabilities[title] ?? []).map((capability) => <li key={capability}>{capability}</li>)}
                </ul>
              </div>
              {hero && <img className="skill-thumbnail" src={hero} alt="" loading="lazy" decoding="async" />}
              <span className="skill-visit" aria-hidden="true"><ArrowUpOutlined rotate={45} /></span>
            </a>
          </li>
        ))}
      </ol>
      <p className="skills-catalog-note">把反复使用的方法，做成下一次可以直接调用的能力。</p>
    </div>
  );
}
