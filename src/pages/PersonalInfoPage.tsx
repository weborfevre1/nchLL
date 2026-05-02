import { Link } from 'react-router'
import personalInfoData from '@/data/personal-info.json'
import Sidebar from '@/components/Sidebar'

export default function PersonalInfoPage() {
  const { user, sidebar, sections } = personalInfoData

  const sidebarItems = sidebar.items.filter((item): item is { label: string; href: string; icon: string; active: boolean } => !('divider' in item))
  const hasDivider = sidebar.items.some(item => 'divider' in item)

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-4 py-8">
      <div className="flex gap-12">
        {/* Sidebar */}
        <Sidebar title={sidebar.title} items={sidebarItems} hasDivider={hasDivider} />

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden">
              <div className="w-full h-full bg-gray-300" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">{user.name}</h1>
              <p className="text-sm text-gray-500">{user.email}</p>
              <p className="text-sm text-gray-500">{user.phone}</p>
            </div>
          </div>

          <div className="border rounded-lg divide-y">
            {sections.map((section, i) => {
              if (section.type === 'profilePhoto') {
                return (
                  <div key={i} className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-full" />
                      <span className="text-sm font-medium">Profile photo</span>
                    </div>
                    <button className="text-sm text-gray-600 hover:text-black">{section.uploadButton}</button>
                  </div>
                )
              }

              if (section.type === 'infoField') {
                return (
                  <div key={i} className="p-6 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{section.label}</p>
                      <p className="text-sm font-medium">{section.value}</p>
                    </div>
                    {section.editable && (
                      <button className="text-sm text-gray-500 hover:text-black">Edit</button>
                    )}
                  </div>
                )
              }

              if (section.type === 'actionField') {
                const actionField = section as typeof section & { actionButton: { href: string; label: string } };
                return (
                  <div key={i} className="p-6 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{section.label}</p>
                      <p className="text-sm text-gray-500">{section.description}</p>
                    </div>
                    <Link to={actionField.actionButton.href} className="px-4 py-2 border rounded text-sm hover:bg-gray-50">
                      {actionField.actionButton.label}
                    </Link>
                  </div>
                )
              }

              if (section.type === 'dangerField') {
                const dangerField = section as typeof section & { actionButton: { label: string } };
                return (
                  <div key={i} className="p-6 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-red-600">{section.label}</p>
                      <p className="text-sm text-gray-500">{section.description}</p>
                    </div>
                    <button className="px-4 py-2 border border-red-200 text-red-600 rounded text-sm hover:bg-red-50">
                      {dangerField.actionButton.label}
                    </button>
                  </div>
                )
              }

              return null
            })}
          </div>
        </div>
      </div>
    </main>
  )
}
