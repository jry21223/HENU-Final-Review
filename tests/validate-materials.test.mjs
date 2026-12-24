import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

const validatorPath = path.resolve('scripts/validate-materials.mjs');

function sha256(contents) {
  return createHash('sha256').update(contents).digest('hex');
}

function runValidator(assetOverrides = {}) {
  const fixtureRoot = mkdtempSync(path.join(os.tmpdir(), 'henu-material-validator-'));
  const contents = 'fixture material\n';
  const subject = assetOverrides.subject || '测试课程';
  const role = assetOverrides.role || '题库练习';
  const title = assetOverrides.title || `${subject}_题库_样例.txt`;
  const publicPath = assetOverrides.publicPath || `${subject}/${role}/${title}`;
  const fullPath = path.join(fixtureRoot, ...publicPath.split('/'));

  mkdirSync(path.dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, contents);
  writeFileSync(
    path.join(fixtureRoot, 'manifest.json'),
    `${JSON.stringify({
      version: 1,
      subjects: [
        {
          name: subject,
          assets: [
            {
              subject,
              role,
              title,
              publicPath,
              bytes: Buffer.byteLength(contents),
              sha256: sha256(contents),
              sourceType: 'community-note',
              sourceNote: '同学整理的复习资料。',
              reviewStatus: 'basic-reviewed',
              containsPersonalInfo: false,
              licenseStatus: 'learning-reference',
              ...assetOverrides,
            },
          ],
        },
      ],
    }, null, 2)}\n`,
  );

  const result = spawnSync(process.execPath, [validatorPath], {
    cwd: fixtureRoot,
    encoding: 'utf8',
  });
  rmSync(fixtureRoot, { recursive: true, force: true });
  return result;
}

// runValidator always writes a regular file. Symlink cases need to lay out the
// fixture themselves, including a target outside the fixture root.
function runValidatorOnFixture(build) {
  const sandbox = mkdtempSync(path.join(os.tmpdir(), 'henu-material-validator-symlink-'));
  const fixtureRoot = path.join(sandbox, 'repo');
  mkdirSync(fixtureRoot, { recursive: true });

  try {
    const asset = build(sandbox, fixtureRoot);
    writeFileSync(
      path.join(fixtureRoot, 'manifest.json'),
      `${JSON.stringify({
        version: 1,
        subjects: [{ name: asset.subject, assets: [asset] }],
      }, null, 2)}\n`,
    );

    return spawnSync(process.execPath, [validatorPath], {
      cwd: fixtureRoot,
      encoding: 'utf8',
    });
  } finally {
    rmSync(sandbox, { recursive: true, force: true });
  }
}

function materialAsset(publicPath, contents) {
  const subject = publicPath.split('/')[0];
  return {
    subject,
    role: '课件',
    title: path.posix.basename(publicPath),
    publicPath,
    bytes: Buffer.byteLength(contents),
    sha256: sha256(contents),
    sourceType: 'community-note',
    sourceNote: '同学整理的复习资料。',
    reviewStatus: 'basic-reviewed',
    containsPersonalInfo: false,
    licenseStatus: 'learning-reference',
  };
}

test('rejects a material file that is a symlink to a file outside the repository', () => {
  const contents = 'outside the repository\n';
  const publicPath = '测试课程/课件/测试课程_课件_伪装.txt';

  const result = runValidatorOnFixture((sandbox, fixtureRoot) => {
    const outside = path.join(sandbox, 'outside-secret.env');
    writeFileSync(outside, contents);

    const fullPath = path.join(fixtureRoot, ...publicPath.split('/'));
    mkdirSync(path.dirname(fullPath), { recursive: true });
    symlinkSync(outside, fullPath);

    // bytes and sha256 match the link target, so every other check passes.
    return materialAsset(publicPath, contents);
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /publicPath is a symbolic link/);
});

test('rejects a material file that is a symlink to another file inside the repository', () => {
  const contents = 'fixture material\n';
  const publicPath = '测试课程/课件/测试课程_课件_副本链接.txt';

  const result = runValidatorOnFixture((sandbox, fixtureRoot) => {
    const realPath = path.join(fixtureRoot, '测试课程', '课件', '测试课程_课件_正本.txt');
    mkdirSync(path.dirname(realPath), { recursive: true });
    writeFileSync(realPath, contents);
    symlinkSync(realPath, path.join(fixtureRoot, ...publicPath.split('/')));

    return materialAsset(publicPath, contents);
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /publicPath is a symbolic link/);
});

test('rejects a material reached through a symlinked course folder', () => {
  const contents = 'outside the repository\n';
  const publicPath = '测试课程/课件/测试课程_课件_样例.txt';

  const result = runValidatorOnFixture((sandbox, fixtureRoot) => {
    // The file itself is a regular file; the course directory is the symlink.
    const outsideCourse = path.join(sandbox, 'outside-course');
    mkdirSync(path.join(outsideCourse, '课件'), { recursive: true });
    writeFileSync(path.join(outsideCourse, '课件', '测试课程_课件_样例.txt'), contents);
    symlinkSync(outsideCourse, path.join(fixtureRoot, '测试课程'));

    return materialAsset(publicPath, contents);
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /publicPath resolves outside the repository/);
});

test('accepts a regular material file (the boundary check does not fire)', () => {
  const contents = 'fixture material\n';
  const publicPath = '测试课程/课件/测试课程_课件_第1章.txt';

  const result = runValidatorOnFixture((sandbox, fixtureRoot) => {
    const fullPath = path.join(fixtureRoot, ...publicPath.split('/'));
    mkdirSync(path.dirname(fullPath), { recursive: true });
    writeFileSync(fullPath, contents);
    return materialAsset(publicPath, contents);
  });

  assert.equal(result.status, 0, result.stderr);
});

test('accepts valid optional intro and tags metadata', () => {
  const result = runValidator({
    intro: '面向测试课程的习题整理，涵盖基础概念与典型例题，便于期末自测与查漏补缺。',
    tags: ['基础概念', '典型例题', '期末自测'],
  });

  assert.equal(result.status, 0, result.stderr);
});

test('rejects intro that is empty, untrimmed, over 300 chars, or contains control/contact chars', () => {
  const emptyResult = runValidator({ intro: '   ' });
  assert.equal(emptyResult.status, 1);
  assert.match(emptyResult.stderr, /intro must be a non-empty trimmed string/);

  const longResult = runValidator({ intro: '测'.repeat(301) });
  assert.equal(longResult.status, 1);
  assert.match(longResult.stderr, /intro must be at most 300 characters/);

  const controlResult = runValidator({ intro: '包含换行\n的简介。' });
  assert.equal(controlResult.status, 1);
  assert.match(controlResult.stderr, /intro must not contain control characters/);

  const contactResult = runValidator({ intro: '如需答疑请联系 test@example.com 获取。' });
  assert.equal(contactResult.status, 1);
  assert.match(contactResult.stderr, /intro must not contain personal or contact details/);
});

test('rejects invalid tags (empty, over limit, too long, control chars, duplicate, contact details)', () => {
  const emptyResult = runValidator({ tags: [] });
  assert.equal(emptyResult.status, 1);
  assert.match(emptyResult.stderr, /tags must be a non-empty array/);

  const tooManyResult = runValidator({
    tags: ['标签1', '标签2', '标签3', '标签4', '标签5', '标签6', '标签7', '标签8', '标签9'],
  });
  assert.equal(tooManyResult.status, 1);
  assert.match(tooManyResult.stderr, /tags must contain at most 8 items/);

  const tooLongResult = runValidator({ tags: ['长'.repeat(25)] });
  assert.equal(tooLongResult.status, 1);
  assert.match(tooLongResult.stderr, /must be at most 24 characters/);

  const controlResult = runValidator({ tags: ['异常\t标签'] });
  assert.equal(controlResult.status, 1);
  assert.match(controlResult.stderr, /must not contain control characters/);

  const dupResult = runValidator({ tags: ['TCP', 'tcp'] });
  assert.equal(dupResult.status, 1);
  assert.match(dupResult.stderr, /must not contain duplicate values/);

  const contactResult = runValidator({ tags: ['QQ:12345678'] });
  assert.equal(contactResult.status, 1);
  assert.match(contactResult.stderr, /must not contain personal or contact details/);

  const topicResult = runValidator({
    intro: '课件讲解进度条、日期选择器、二维码与弹窗等特殊组件。',
    tags: ['二维码组件', '特殊组件'],
  });
  assert.equal(topicResult.status, 0, topicResult.stderr);
});

test('accepts canonical courseware role', () => {
  const result = runValidator({
    role: '课件',
    title: '测试课程_课件_第1章.pptx',
  });

  assert.equal(result.status, 0, result.stderr);
});

test('accepts canonical courseware role with a legacy physical folder during migration', () => {
  const result = runValidator({
    role: '课件',
    title: '测试课程_课件_第1章.pptx',
    publicPath: '测试课程/课件PPT/测试课程_课件_第1章.pptx',
  });

  assert.equal(result.status, 0, result.stderr);
});

test('accepts a legacy role temporarily and reports a migration warning', () => {
  const result = runValidator({
    role: '课件PPT',
    title: '测试课程_课件_第1章.pptx',
  });

  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stderr, /Legacy material roles remain for migration compatibility/);
});

test('accepts electronic textbook role', () => {
  const result = runValidator({
    role: '电子版教材',
    title: '测试课程_教材_示例.pdf',
    sourceNote: '资料维护者已确认取得本文件的公开再分发授权。',
    reviewStatus: 'verified',
    licenseStatus: 'authorized-redistribution',
  });

  assert.equal(result.status, 0, result.stderr);
});

test('rejects an electronic textbook without verified redistribution authorization', () => {
  const result = runValidator({
    role: '电子版教材',
    title: '测试课程_教材_待复核示例.pdf',
    reviewStatus: 'needs_review',
    licenseStatus: 'public-review-only',
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /electronic textbooks require verified redistribution authorization/);
});

test('accepts verified author and collector attribution', () => {
  const result = runValidator({
    attribution: {
      authors: ['课程资料原作者'],
      collectors: ['资料收集者'],
    },
  });

  assert.equal(result.status, 0, result.stderr);
});

test('rejects attribution that is not a non-empty string list', () => {
  const result = runValidator({
    attribution: {
      authors: '课程资料原作者',
    },
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /attribution\.authors must be a non-empty array of non-empty strings/);
});

test('rejects attribution values that expose contact details', () => {
  const result = runValidator({
    attribution: {
      collectors: ['collector@example.com'],
    },
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /attribution must use a public display name or handle, not contact details/);
});

test('rejects manifest metadata that admits contact details', () => {
  const result = runValidator({
    sourceNote: '民间整理资料，含作者水印与联系方式。',
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /sourceNote indicates personal or contact information/);
});

test('does not accept the historical exception status on a new path', () => {
  const result = runValidator({
    licenseStatus: 'teacher_shared_exception',
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /teacher_shared_exception is restricted to the approved historical files/);
});

test('does not accept replacement content at an approved historical path', () => {
  const result = runValidator({
    subject: '思想道德与法治',
    role: '复习讲义',
    title: '思想道德与法治_复习讲义_2025年冬最新考试重点.pdf',
    publicPath: '思想道德与法治/复习讲义/思想道德与法治_复习讲义_2025年冬最新考试重点.pdf',
    licenseStatus: 'teacher_shared_exception',
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /teacher_shared_exception is restricted to the approved historical files/);
});

test('requires year-uncertain material to stay in the canonical review role', () => {
  const result = runValidator({
    sourceType: 'student-recall',
    sourceNote: '同学回忆版，年份待复核。',
    reviewStatus: 'needs_review',
    uncertainty: 'year_uncertain',
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /uncertainty 'year_uncertain' requires role '待复核资料'/);
});

test('accepts year-uncertain material in the legacy review folder during migration', () => {
  const result = runValidator({
    role: '待复核资料',
    title: '测试课程_待复核_样例.txt',
    publicPath: '测试课程/待复核课件PPT/测试课程_待复核_样例.txt',
    sourceType: 'student-recall',
    sourceNote: '同学回忆版，年份待复核。',
    reviewStatus: 'needs_review',
    uncertainty: 'year_uncertain',
  });

  assert.equal(result.status, 0, result.stderr);
});
